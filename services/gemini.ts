
import { GoogleGenAI } from "@google/genai";
import { WeatherData, NewsItem, Language, GroundingSource } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey });

const getLanguageName = (code: Language): string => {
  const map: Record<Language, string> = {
    'en': 'English',
    'es': 'Spanish',
    'fr': 'French',
    'de': 'German',
    'ja': 'Japanese',
    'zh': 'Chinese (Simplified)'
  };
  return map[code] || 'English';
};

export const fetchWeatherData = async (city: string, lang: Language = 'en'): Promise<WeatherData> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please set process.env.API_KEY");
  }

  const modelId = "gemini-2.5-flash";
  const languageName = getLanguageName(lang);

  const systemInstruction = `You are an expert meteorological AI assistant. Your goal is to provide accurate, real-time weather data and practical safety advice.
  Always return valid JSON. Do not include markdown formatting or conversational text outside the JSON block.`;

  const prompt = `
    Find the current real-time weather for ${city}.
    
    CRITICAL INSTRUCTIONS:
    1. **Language**: Provide ALL text fields (condition, summary, warning, tips, forecast.condition, forecast.day, localDate) in ${languageName}.
    2. **Humidity & Wind**: Must be provided. If exact real-time reading is unavailable, provide the most accurate forecast estimate for the current hour. Format Humidity as "XX%" and Wind as "XX km/h Direction".
    3. **Air Quality**: Provide the current Air Quality Index (AQI) as a number (0-500).
    4. **Warning**: Provide a specific weather warning or advisory for the day based on the conditions and location (e.g., "Heat Advisory", "High Wind Warning"). If weather is calm, provide a helpful safety tip or mild note.
    5. **Daily Tips**: Provide exactly 5 short, practical daily tips for the user based on the specific weather and location.
    6. **Day/Night Status**: Explicitly determine if it is currently daytime or nighttime in ${city} right now based on its timezone and current time. Return true for day, false for night.
    7. **Weekly Forecast**: Provide a 7-day forecast starting from today.
    8. **Units**: Always return temperatures in Celsius.
    9. **Timezone**: Provide the valid IANA Timezone ID for ${city} (e.g., "America/New_York", "Europe/London", "Asia/Tokyo").
    10. **Local Time & Date**: Provide the current local time string as a fallback.

    Format the output strictly as a JSON object inside a markdown code block.
    JSON Schema:
    {
      "temp": number,
      "condition": "string",
      "humidity": "string",
      "wind": "string",
      "location": "string (City, Country)",
      "feelsLike": number,
      "summary": "string",
      "aqi": number,
      "warning": "string",
      "tips": ["string", "string", "string", "string", "string"],
      "isDay": boolean,
      "timeZone": "string",
      "localTime": "string",
      "localDate": "string",
      "forecast": [
        { 
          "day": "string", 
          "tempHigh": number, 
          "tempLow": number, 
          "condition": "string" 
        }
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "";
    
    // Extract sources if available
    const sources: GroundingSource[] = [];
    if (response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
      response.candidates[0].groundingMetadata.groundingChunks.forEach((chunk) => {
        if (chunk.web?.uri) {
          sources.push({
            uri: chunk.web.uri,
            title: chunk.web.title || new URL(chunk.web.uri).hostname
          });
        }
      });
    }

    // Deduplicate sources based on URI
    const uniqueSources = Array.from(new Map(sources.map(s => [s.uri, s])).values());

    // Extract JSON from markdown code block
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```\n([\s\S]*?)\n```/) || text.match(/{[\s\S]*}/);
    
    if (jsonMatch) {
      const jsonString = jsonMatch[1] || jsonMatch[0];
      try {
        const parsedData = JSON.parse(jsonString);
        return {
          ...parsedData,
          // Ensure defaults if model misses a field
          aqi: parsedData.aqi || 0,
          warning: parsedData.warning || "Conditions are normal.",
          tips: parsedData.tips || [],
          forecast: parsedData.forecast || [],
          humidity: parsedData.humidity || "50%",
          wind: parsedData.wind || "10 km/h", 
          sources: uniqueSources, 
          isDay: parsedData.isDay !== undefined ? parsedData.isDay : true,
          timeZone: parsedData.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone,
          localTime: parsedData.localTime || new Date().toLocaleTimeString(),
          localDate: parsedData.localDate || new Date().toLocaleDateString()
        };
      } catch (e) {
        console.error("Failed to parse JSON from Gemini response", e);
        throw new Error("Failed to parse weather data.");
      }
    } else {
      throw new Error("Could not retrieve structured weather data.");
    }

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    
    // Explicitly handle 429 Resource Exhausted errors
    if (
      error.status === 429 || 
      error.code === 429 || 
      error?.message?.includes('429') || 
      error?.message?.includes('quota') ||
      error?.message?.includes('RESOURCE_EXHAUSTED')
    ) {
      throw new Error("Daily API quota exceeded. Please try again later.");
    }

    throw error;
  }
};

export const fetchWeatherNews = async (lang: Language = 'en'): Promise<NewsItem[]> => {
  if (!apiKey) {
    console.warn("API Key missing for news fetch");
    return [];
  }

  const modelId = "gemini-2.5-flash";
  const languageName = getLanguageName(lang);
  
  const systemInstruction = "You are a news curator. Provide output in JSON format only.";

  const prompt = `
    Find 3 major international weather news stories happening right now or today.
    Focus on significant events like storms, heatwaves, heavy rain, or unusual weather patterns globally.
    
    INSTRUCTION: Provide the headlines, summaries, and locations in ${languageName}.

    Format the output strictly as a JSON array of objects inside a markdown code block.
    JSON Schema:
    [
      {
        "headline": "string (translated)",
        "summary": "string (max 20 words, translated)",
        "location": "string (City or Country, translated)",
        "category": "string (Choose strictly one of: Storm, Heat, Cold, Rain, Snow, General)",
        "url": "string (URL to the source if available, otherwise empty)"
      }
    ]
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "";
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```\n([\s\S]*?)\n```/) || text.match(/\[[\s\S]*\]/);

    if (jsonMatch) {
      const jsonString = jsonMatch[1] || jsonMatch[0];
      try {
        const newsItems = JSON.parse(jsonString);
        return newsItems;
      } catch (e) {
        console.error("Failed to parse news JSON", e);
        return [];
      }
    }
    return [];
  } catch (error: any) {
    console.error("Gemini News API Error:", error);
    // Silent fail for news if quota exceeded
    if (error.status === 429 || error.code === 429 || error?.message?.includes('429')) {
      console.warn("Skipping news fetch due to quota limit");
    }
    return [];
  }
};
