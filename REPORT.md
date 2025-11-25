# Project Report: Kilma Weather AI

**Project Name:** Kilma  
**Tagline:** Predict the Unpredictable  
**Version:** 2.1  
**Technology Stack:** React (TypeScript), Tailwind CSS, Google Gemini API

---

## 1. Abstract

Kilma is a next-generation weather forecasting application that creates a paradigm shift from traditional static data displays to an AI-native experience. Unlike conventional weather apps that rely on rigid API endpoints, Kilma utilizes the **Google Gemini 2.5 Flash model** combined with **Google Search Grounding** to interpret real-time meteorological data, generate context-aware safety advice, and curate global weather news. The application features a highly immersive, glassmorphism-based UI with dynamic parallax backgrounds that visually simulate current weather conditions.

---

## 2. Introduction

### 2.1 Problem Statement
Most weather applications suffer from two main issues:
1.  **Static Data Presentation:** They display raw numbers (humidity, pressure) without context or actionable advice.
2.  **Lack of Immersion:** The visual interface rarely reflects the actual "feeling" of the weather outside.

### 2.2 Project Objectives
*   To leverage Generative AI for retrieving and formatting real-time weather data.
*   To provide actionable daily tips and safety advisories based on specific weather conditions.
*   To create a visually immersive experience using dynamic animations, parallax effects, and adaptive theming.

> **[INSERT SCREENSHOT HERE: Home Screen / Main Dashboard]**  
> *Figure 1: Kilma Home Screen showing the main search interface and immersive background.*

---

## 3. System Architecture & Technology Stack

### 3.1 Frontend Framework
*   **React 19:** Utilized for building a component-based, reactive user interface.
*   **TypeScript:** Ensures type safety and code maintainability, particularly for the complex weather data interfaces.

### 3.2 Styling & UI
*   **Tailwind CSS:** Used for utility-first styling, enabling complex gradients, glassmorphism effects (`backdrop-blur`), and responsive design.
*   **Custom CSS Animations:** Keyframe animations for rain, snow, thunder, and UI interactions defined in the global styles.

### 3.3 Artificial Intelligence (The Backend Logic)
*   **Google Gemini API (@google/genai):** The core engine of the application.
    *   **Model:** `gemini-2.5-flash` (Optimized for speed and low latency).
    *   **Grounding:** Uses `googleSearch` tool to fetch live, real-world data.

---

## 4. Key Features

### 4.1 AI-Powered Weather Data
Instead of querying specific weather endpoints, Kilma sends a natural language prompt to Gemini: *"Find the current real-time weather for [City]"*. The AI retrieves data via Google Search and formats it into a JSON object containing temperature, condition, humidity, wind speed, AQI, and a 7-day forecast.

> **[INSERT SCREENSHOT HERE: Weather Card Detail View]**  
> *Figure 2: Detailed Weather Card showing temperature, stats, and the AI-generated daily tips.*

### 4.2 Dynamic Immersive UI
The application interface changes completely based on the weather:
*   **Parallax Backgrounds:** Background layers shift based on mouse/device movement to create depth.
*   **Particle Systems:** Custom React logic generates rain drops, snowflakes, or clouds that animate across the screen.
*   **Adaptive Theming:** The `WeatherCard` component changes its glass tint (Gold for Sunny, Slate for Rain, Dark for Night) to match the environment.

> **[INSERT SCREENSHOT HERE: Different Weather Themes (e.g., Rainy vs. Sunny)]**  
> *Figure 3: Adaptive theming showcasing different visual states based on weather conditions.*

### 4.3 Global Weather News
A dedicated AI agent fetches 3 major international weather news stories. It categorizes them (Storm, Heat, Cold, etc.) and summarizes them, providing users with a global meteorological perspective.

> **[INSERT SCREENSHOT HERE: Global News Section]**  
> *Figure 4: The AI-curated Global Weather News section.*

### 4.4 Custom Visualizations
*   **Animated AQI Gauge:** A custom SVG component that visualizes air quality on a color gradient.
*   **Weather Loader:** A custom loading state that cycles through weather icons instead of a generic spinner.

---

## 5. Implementation Details

### 5.1 Prompt Engineering Strategy
The application relies on a strict prompt structure found in `services/gemini.ts`.
*   **Role Definition:** The AI is instructed to act as a weather data parser.
*   **JSON Enforcement:** The prompt explicitly asks for a JSON schema inside a markdown code block to prevent "hallucinations" or conversational text in the response.

### 5.2 Error Handling
*   **Quota Management:** Specific logic detects `429 RESOURCE_EXHAUSTED` errors from the Gemini API and presents a user-friendly message regarding API limits.

---

## 6. Challenges & Solutions

| Challenge | Solution |
| :--- | :--- |
| **Data Consistency** | LLMs can be unpredictable. We implemented a strict JSON Schema definition in the prompt and wrapped the parsing logic in try-catch blocks. |
| **API Latency** | Used `gemini-2.5-flash` which is optimized for speed, and implemented a custom `WeatherLoader` animation to keep the user engaged. |
| **Visual Clutter** | With so much data (News, Tips, Forecast), the UI was split into "Chips" and Glass Panels to maintain visual hierarchy. |

---

## 7. Conclusion
Kilma demonstrates the power of integrating Large Language Models directly into frontend applications. By bypassing traditional rigid APIs and allowing AI to interpret raw data, Kilma provides a more human-centric, context-aware, and visually engaging weather experience.

> **[INSERT SCREENSHOT HERE: Mobile View / Responsive Design]**  
> *Figure 5: Mobile responsiveness of the application.*
