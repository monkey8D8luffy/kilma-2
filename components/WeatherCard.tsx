
import React, { useState, useEffect } from 'react';
import { 
  Cloud, 
  Sun, 
  Moon,
  CloudMoon,
  CloudRain, 
  Snowflake, 
  CloudLightning, 
  Wind, 
  Droplets, 
  MapPin,
  ShieldAlert,
  CalendarDays,
  Lightbulb,
  ExternalLink
} from 'lucide-react';
import { WeatherData, Unit, Language } from '../types';

interface WeatherCardProps {
  data: WeatherData;
  unit: Unit;
  language: Language;
}

// Translation dictionary for static UI elements
const LABELS: Record<Language, Record<string, string>> = {
  en: {
    feelsLike: 'Feels like',
    dailyTips: 'Daily Tips',
    currentDetails: 'Current Details',
    humidity: 'Humidity',
    wind: 'Wind',
    aqi: 'Air Quality',
    advisory: 'Daily Advisory',
    forecast: 'Forecast',
    weekForecast: '7-Day Forecast',
    unavailable: 'Forecast unavailable'
  },
  es: {
    feelsLike: 'Sensación',
    dailyTips: 'Consejos Diarios',
    currentDetails: 'Detalles Actuales',
    humidity: 'Humedad',
    wind: 'Viento',
    aqi: 'Calidad del Aire',
    advisory: 'Aviso Diario',
    forecast: 'Pronóstico',
    weekForecast: 'Pronóstico 7 Días',
    unavailable: 'Pronóstico no disponible'
  },
  fr: {
    feelsLike: 'Ressenti',
    dailyTips: 'Conseils du Jour',
    currentDetails: 'Détails Actuels',
    humidity: 'Humidité',
    wind: 'Vent',
    aqi: 'Qualité de l\'Air',
    advisory: 'Avis du Jour',
    forecast: 'Prévisions',
    weekForecast: 'Prévisions 7 Jours',
    unavailable: 'Prévisions indisponibles'
  },
  de: {
    feelsLike: 'Gefühlt wie',
    dailyTips: 'Tägliche Tipps',
    currentDetails: 'Aktuelle Details',
    humidity: 'Feuchtigkeit',
    wind: 'Wind',
    aqi: 'Luftqualität',
    advisory: 'Täglicher Hinweis',
    forecast: 'Vorhersage',
    weekForecast: '7-Tage-Vorhersage',
    unavailable: 'Vorhersage nicht verfügbar'
  },
  ja: {
    feelsLike: '体感温度',
    dailyTips: '今日のアドバイス',
    currentDetails: '現在の詳細',
    humidity: '湿度',
    wind: '風',
    aqi: '空気質指数',
    advisory: '今日の注意報',
    forecast: '予報',
    weekForecast: '週間予報',
    unavailable: '予報なし'
  },
  zh: {
    feelsLike: '体感温度',
    dailyTips: '每日贴士',
    currentDetails: '当前详情',
    humidity: '湿度',
    wind: '风速',
    aqi: '空气质量',
    advisory: '每日建议',
    forecast: '预报',
    weekForecast: '七天预报',
    unavailable: '暂无预报'
  }
};

// Theme Logic
const getWeatherTheme = (condition: string, isDay: boolean) => {
  const lower = condition.toLowerCase();
  
  // Base Glass Theme (Optimized for Night/Dark)
  const baseTheme = {
    // Gradient creates depth: top-left lighter, bottom-right darker
    cardBg: "bg-gradient-to-br from-white/10 via-white/5 to-white/5 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]",
    borderColor: "border-white/10",
    text: "text-white",
    subText: "text-white/70",
    label: "text-white/50",
    // Panels look like floating chips with a top-down subtle gradient
    panelBg: "bg-gradient-to-b from-white/10 to-white/5 hover:from-white/15 hover:to-white/10 shadow-lg shadow-black/5",
    panelBorder: "border-white/10",
    divider: "border-white/10", 
    icon: "text-indigo-200"
  };

  // NIGHT THEMES
  if (!isDay) {
     if (lower.includes('cloud')) return { 
       ...baseTheme, 
       cardBg: "bg-gradient-to-br from-slate-900/60 via-slate-800/40 to-slate-900/60 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]" 
     };
     if (lower.includes('clear')) return { 
       ...baseTheme, 
       cardBg: "bg-gradient-to-br from-indigo-950/60 via-indigo-900/40 to-indigo-950/60 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]" 
     };
     if (lower.includes('rain')) return { 
       ...baseTheme, 
       cardBg: "bg-gradient-to-br from-blue-950/70 via-slate-900/50 to-blue-950/70 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]" 
     };
     return baseTheme;
  }

  // DAY THEMES
  
  // Snow / Fog / Mist (Light Frosted Glass)
  if (lower.includes('snow') || lower.includes('blizzard') || lower.includes('fog') || lower.includes('mist')) {
    return {
      cardBg: "bg-gradient-to-br from-white/60 via-white/40 to-white/50 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)]",
      borderColor: "border-white/40",
      text: "text-slate-800",
      subText: "text-slate-600",
      label: "text-slate-500",
      panelBg: "bg-gradient-to-b from-white/60 to-white/40 hover:from-white/70 hover:to-white/50 shadow-sm",
      panelBorder: "border-white/30",
      divider: "border-slate-800/10",
      icon: "text-blue-600"
    };
  }

  // Rain (Dark Blue/Slate Glass)
  if (lower.includes('rain') || lower.includes('drizzle') || lower.includes('shower')) {
     return {
       ...baseTheme,
       cardBg: "bg-gradient-to-br from-slate-800/60 via-slate-800/40 to-slate-900/60 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)]",
       panelBg: "bg-gradient-to-b from-slate-700/40 to-slate-700/20 hover:from-slate-700/50 hover:to-slate-700/30",
       borderColor: "border-white/20",
       icon: "text-blue-300"
     };
  }

  // Storm (Deep Dark Glass)
  if (lower.includes('thunder') || lower.includes('storm')) {
     return {
       ...baseTheme,
       cardBg: "bg-gradient-to-br from-gray-900/80 via-gray-800/60 to-gray-900/80",
       borderColor: "border-yellow-500/20",
       icon: "text-yellow-400"
     };
  }

  // Sunny / Clear (Warm Amber Glass)
  if (lower.includes('clear') || lower.includes('sun') || lower.includes('sunny')) {
     return {
       ...baseTheme,
       // Warm glow gradient
       cardBg: "bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-amber-500/5 shadow-[0_8px_32px_0_rgba(245,158,11,0.1)]",
       borderColor: "border-white/30",
       panelBg: "bg-gradient-to-b from-white/20 to-white/10 hover:from-white/25 hover:to-white/15",
       icon: "text-orange-400"
     };
  }

  // Cloudy (Neutral/Grey Glass)
  if (lower.includes('cloud') || lower.includes('overcast')) {
     return {
       ...baseTheme,
       cardBg: "bg-gradient-to-br from-slate-600/40 via-slate-500/20 to-slate-600/30",
       panelBg: "bg-gradient-to-b from-white/15 to-white/5 hover:from-white/20 hover:to-white/10",
       icon: "text-gray-300"
     };
  }

  return baseTheme;
};

const getWeatherIcon = (condition: string, isDay: boolean, size: 'large' | 'small' = 'large') => {
  const lowerCond = condition.toLowerCase();
  
  let IconComponent;
  let colorClass;
  let animationClass = size === 'large' ? "animate-float" : ""; 

  if (lowerCond.includes('rain') || lowerCond.includes('drizzle') || lowerCond.includes('lluvia') || lowerCond.includes('pluie') || lowerCond.includes('regen') || lowerCond.includes('雨')) {
    IconComponent = CloudRain;
    colorClass = "text-blue-400";
  } else if (lowerCond.includes('snow') || lowerCond.includes('ice') || lowerCond.includes('nieve') || lowerCond.includes('neige') || lowerCond.includes('schnee') || lowerCond.includes('雪')) {
    IconComponent = Snowflake;
    colorClass = "text-cyan-200";
    if (size === 'large') animationClass = "animate-spin-slow";
  } else if (lowerCond.includes('storm') || lowerCond.includes('thunder') || lowerCond.includes('tormenta') || lowerCond.includes('orage') || lowerCond.includes('gewitter') || lowerCond.includes('雷')) {
    IconComponent = CloudLightning;
    colorClass = "text-yellow-400";
    if (size === 'large') animationClass = "animate-pulse-glow";
  } else if (lowerCond.includes('cloud') || lowerCond.includes('overcast') || lowerCond.includes('partly') || lowerCond.includes('nublado') || lowerCond.includes('nuage') || lowerCond.includes('wolken') || lowerCond.includes('雲')) {
    if (!isDay) {
      IconComponent = CloudMoon;
      colorClass = "text-slate-300";
    } else {
      IconComponent = Cloud;
      colorClass = "text-gray-300";
    }
  } else if (lowerCond.includes('clear') || lowerCond.includes('sun') || lowerCond.includes('fair') || lowerCond.includes('despejado') || lowerCond.includes('soleil') || lowerCond.includes('sonnig') || lowerCond.includes('晴')) {
    if (!isDay) {
      IconComponent = Moon;
      colorClass = "text-indigo-200";
      if (size === 'large') animationClass = "animate-float";
    } else {
      IconComponent = Sun;
      colorClass = "text-orange-400";
      if (size === 'large') animationClass = "animate-spin-slow";
    }
  } else {
    // Default fallback
    if (!isDay) {
      IconComponent = Moon;
      colorClass = "text-indigo-200";
    } else {
      IconComponent = Cloud;
      colorClass = "text-gray-400";
    }
  }

  const iconSize = size === 'large' ? "w-24 h-24 md:w-32 md:h-32" : "w-6 h-6";

  return (
    <div className={animationClass}>
      <IconComponent className={`${iconSize} ${colorClass} drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]`} />
    </div>
  );
};

const getAQIInfo = (aqi: number) => {
  if (aqi <= 50) return { label: 'Good', color: 'text-green-400', iconBg: 'bg-green-500/20' };
  if (aqi <= 100) return { label: 'Moderate', color: 'text-yellow-400', iconBg: 'bg-yellow-500/20' };
  if (aqi <= 150) return { label: 'Sensitive', color: 'text-orange-400', iconBg: 'bg-orange-500/20' };
  if (aqi <= 200) return { label: 'Unhealthy', color: 'text-red-400', iconBg: 'bg-red-500/20' };
  if (aqi <= 300) return { label: 'Very Unhealthy', color: 'text-purple-400', iconBg: 'bg-purple-500/20' };
  return { label: 'Hazardous', color: 'text-rose-600', iconBg: 'bg-rose-500/20' };
};

const convertTemp = (tempC: number, unit: Unit): number => {
  if (unit === 'C') return Math.round(tempC);
  return Math.round((tempC * 9/5) + 32);
};

// Custom Gauge Component
const AQIGauge = ({ aqi, className }: { aqi: number, className?: string }) => {
  const value = Math.min(Math.max(aqi, 0), 500);
  const rotation = -90 + (value / 500) * 180;

  return (
    <svg viewBox="0 0 100 55" className={className}>
      <defs>
        <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="20%" stopColor="#facc15" />
          <stop offset="40%" stopColor="#fb923c" />
          <stop offset="60%" stopColor="#f87171" />
          <stop offset="80%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#e11d48" />
        </linearGradient>
      </defs>
      <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="8" strokeLinecap="round" />
      <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="url(#gaugeGradient)" strokeWidth="8" strokeLinecap="round" />
      <g transform={`rotate(${rotation} 50 50)`} className="transition-transform duration-1000 ease-out">
        <path d="M 50 50 L 50 15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx="50" cy="50" r="4" fill="currentColor" />
      </g>
    </svg>
  );
};

export const WeatherCard: React.FC<WeatherCardProps> = ({ data, unit, language }) => {
  const [clock, setClock] = useState(new Date());
  
  // Compute theme based on weather condition
  const theme = getWeatherTheme(data.condition, data.isDay);

  useEffect(() => {
    setClock(new Date());
    const timer = setInterval(() => {
      setClock(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    try {
      return clock.toLocaleTimeString(language === 'en' ? 'en-US' : language, {
        timeZone: data.timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } catch (e) {
      return data.localTime;
    }
  };

  const aqiInfo = getAQIInfo(data.aqi);
  const text = LABELS[language];
  
  const isLightTheme = theme.text.includes('slate');
  
  return (
    <div className={`w-full max-w-5xl mx-auto mt-4 md:mt-6 animate-fade-in pb-8`}>
      {/* Main Container */}
      <div className={`relative overflow-hidden rounded-[2.5rem] ${theme.cardBg} backdrop-blur-3xl p-6 md:p-10 border ${theme.borderColor} transition-all duration-700`}>
        
        {/* Reflection & Noise Overlays */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-60"></div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-30"></div>
        <div className="absolute inset-0 opacity-[0.02] bg-repeat pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>

        {/* Content Layer */}
        <div className="relative z-10 flex flex-col gap-8">

          {/* Header Row: Location & Date/Time */}
          <div className={`flex flex-col md:flex-row justify-between items-start md:items-center border-b ${theme.divider} pb-6`}>
             <div className="flex items-center space-x-3 group cursor-default">
                <MapPin className={`w-6 h-6 ${isLightTheme ? 'text-blue-600' : 'text-blue-400'} group-hover:animate-bounce`} />
                <h2 className={`text-xl md:text-3xl font-bold tracking-tight ${theme.text} uppercase drop-shadow-sm`}>{data.location}</h2>
             </div>
             <div className={`flex items-center space-x-4 mt-4 md:mt-0 ${theme.text} ${theme.panelBg} rounded-full px-5 py-2 border ${theme.panelBorder} shadow-sm backdrop-blur-md`}>
                <span className="font-medium text-sm tracking-wide opacity-90">{data.localDate}</span>
                <span className="h-4 w-px bg-current opacity-30"></span>
                <div className="flex items-center space-x-2">
                   <span className="font-bold text-lg tabular-nums tracking-wide">{formatTime()}</span>
                   {data.isDay ? 
                      <Sun className="w-4 h-4 text-orange-400 animate-spin-slow" /> : 
                      <Moon className="w-4 h-4 text-indigo-200" />
                   }
                </div>
             </div>
          </div>

          {/* Split Section: Weather (Left) & Vertical Stats (Right) */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 py-6">
            
            {/* Left: Main Weather Status */}
            <div className="flex flex-col items-center justify-center text-center">
              <div className="mb-6 transform hover:scale-110 transition-transform duration-700 ease-out">
                {getWeatherIcon(data.condition, data.isDay, 'large')}
              </div>
              <h1 className={`text-8xl md:text-[8rem] font-bold ${theme.text} tracking-tighter drop-shadow-xl leading-none`}>
                {convertTemp(data.temp, unit)}°
              </h1>
              <div className="mt-4 space-y-2">
                 <p className={`text-2xl md:text-4xl font-semibold ${theme.text} drop-shadow-sm`}>{data.condition}</p>
                 <p className={`${theme.subText} text-lg md:text-xl font-light tracking-wide`}>{text.feelsLike} {convertTemp(data.feelsLike, unit)}°</p>
              </div>
            </div>

            {/* Right: Vertical Stats Stack - Symmetrical Arrangement */}
            <div className="flex flex-col w-full max-w-sm gap-4">
               
               {/* Humidity */}
               <div className={`flex items-center justify-between p-5 rounded-3xl ${theme.panelBg} backdrop-blur-xl border ${theme.panelBorder} transition-all duration-300 group hover:bg-white/10`}>
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-full ${isLightTheme ? 'bg-blue-100/60 text-blue-600' : 'bg-blue-500/20 text-blue-400'} group-hover:scale-110 transition-transform`}>
                      <Droplets className="w-5 h-5" />
                    </div>
                    <span className={`text-sm ${theme.label} uppercase font-bold tracking-widest`}>{text.humidity}</span>
                  </div>
                  <span className={`text-xl font-bold ${theme.text}`}>{data.humidity}</span>
               </div>

               {/* Wind */}
               <div className={`flex items-center justify-between p-5 rounded-3xl ${theme.panelBg} backdrop-blur-xl border ${theme.panelBorder} transition-all duration-300 group hover:bg-white/10`}>
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-full ${isLightTheme ? 'bg-purple-100/60 text-purple-600' : 'bg-purple-500/20 text-purple-400'} group-hover:scale-110 transition-transform`}>
                      <Wind className="w-5 h-5" />
                    </div>
                    <span className={`text-sm ${theme.label} uppercase font-bold tracking-widest`}>{text.wind}</span>
                  </div>
                  <span className={`text-lg font-bold ${theme.text}`}>{data.wind}</span>
               </div>

               {/* AQI - Symmetrical Style */}
               <div className={`flex items-center justify-between p-5 rounded-3xl ${theme.panelBg} backdrop-blur-xl border ${theme.panelBorder} transition-all duration-300 group hover:bg-white/10`}>
                  <div className="flex items-center gap-4">
                    {/* Gauge Container - Matches Icon Dimensions */}
                    <div className={`w-10 h-10 flex items-center justify-center rounded-full ${isLightTheme ? 'bg-red-100/60' : 'bg-red-500/20'} group-hover:scale-110 transition-transform`}>
                       <AQIGauge aqi={data.aqi} className={`w-8 h-8 pb-1 ${aqiInfo.color}`} />
                    </div>
                    <div className="flex flex-col">
                      <span className={`text-sm ${theme.label} uppercase font-bold tracking-widest leading-none`}>{text.aqi}</span>
                      <span className={`text-xs font-bold ${aqiInfo.color} mt-1 leading-none opacity-90`}>{aqiInfo.label}</span>
                    </div>
                  </div>
                  <span className={`text-xl font-bold ${theme.text}`}>{data.aqi}</span>
               </div>

            </div>

          </div>

          {/* Advisory Text Banner (if active) */}
          {data.warning && (
              <div className={`p-5 rounded-2xl ${isLightTheme ? 'bg-amber-500/10 border-amber-500/20' : 'bg-gradient-to-r from-amber-500/10 to-amber-600/5 border-amber-500/10'} border flex items-start space-x-4 backdrop-blur-sm`}>
                <ShieldAlert className={`w-6 h-6 shrink-0 mt-0.5 ${isLightTheme ? 'text-amber-600' : 'text-amber-400'}`} />
                <p className={`text-sm md:text-base ${theme.text} leading-relaxed font-medium`}>{data.warning}</p>
              </div>
          )}
          
          {/* Daily Tips Section */}
          {data.tips && data.tips.length > 0 && (
            <div className={`p-6 rounded-3xl ${theme.panelBg} backdrop-blur-xl border ${theme.panelBorder}`}>
              <h3 className={`text-xs font-bold uppercase tracking-widest ${theme.label} mb-5 flex items-center`}>
                <Lightbulb className="w-4 h-4 mr-2" /> {text.dailyTips}
              </h3>
              <ul className="space-y-4">
                {data.tips.map((tip, index) => (
                  <li key={index} className={`flex items-start space-x-4 text-sm ${theme.text}`}>
                      <span className={`block w-1.5 h-1.5 mt-2 rounded-full ${isLightTheme ? 'bg-blue-500' : 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.6)]'} flex-shrink-0`} />
                      <span className="opacity-90 leading-relaxed font-light tracking-wide">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 7 Day Forecast */}
          <div className={`rounded-3xl ${theme.panelBg} backdrop-blur-xl border ${theme.panelBorder} p-6`}>
              <h3 className={`text-xs font-bold uppercase tracking-widest ${theme.label} mb-5 flex items-center`}>
                <CalendarDays className="w-4 h-4 mr-2" /> {text.weekForecast}
              </h3>
              <div className="flex flex-row overflow-x-auto pb-4 md:pb-0 gap-4 md:grid md:grid-cols-7 md:gap-4 snap-x scrollbar-hide">
                {data.forecast.map((day, i) => (
                  <div key={i} className={`flex-shrink-0 w-28 md:w-auto snap-center flex flex-col items-center justify-between p-4 rounded-2xl ${isLightTheme ? 'bg-white/30 hover:bg-white/50' : 'bg-white/5 hover:bg-white/10'} border border-transparent hover:border-white/20 transition-all duration-300`}>
                      <span className={`text-sm font-bold ${theme.text} uppercase tracking-wider`}>{day.day}</span>
                      <div className="my-4 transform scale-110 drop-shadow-md">{getWeatherIcon(day.condition, true, 'small')}</div>
                      <div className="flex flex-col items-center gap-1">
                        <span className={`text-xl font-bold ${theme.text}`}>{convertTemp(day.tempHigh, unit)}°</span>
                        <span className={`text-sm ${theme.subText}`}>{convertTemp(day.tempLow, unit)}°</span>
                      </div>
                  </div>
                ))}
              </div>
          </div>
          
          {/* Sources / Grounding */}
          {data.sources && data.sources.length > 0 && (
            <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap gap-3 justify-center md:justify-start">
               <span className={`text-xs font-bold uppercase tracking-widest ${theme.label} flex items-center`}>
                 Sources:
               </span>
               {data.sources.map((source, idx) => (
                 <a 
                   key={idx} 
                   href={source.uri} 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className={`text-xs ${theme.subText} hover:${theme.text} transition-colors flex items-center bg-white/5 px-2 py-1 rounded-md`}
                 >
                   {source.title}
                   <ExternalLink className="w-3 h-3 ml-1 opacity-50" />
                 </a>
               ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
