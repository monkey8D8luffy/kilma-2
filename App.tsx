
import React, { useState, useEffect, useRef } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { NewsSection } from './components/NewsSection';
import { WeatherBackground } from './components/WeatherBackground';
import { SettingsModal } from './components/SettingsModal';
import { fetchWeatherData, fetchWeatherNews } from './services/gemini';
import { WeatherData, NewsItem, AppSettings } from './types';
import { Snowflake, Settings2 } from 'lucide-react';

const App: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [newsLoading, setNewsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentCity, setCurrentCity] = useState<string | null>(null);
  
  // Settings State
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<AppSettings>({
    unit: 'C',
    language: 'en'
  });

  const containerRef = useRef<HTMLDivElement>(null);

  // Load News on Mount or Language Change
  useEffect(() => {
    const loadNews = async () => {
      setNewsLoading(true);
      try {
        const newsItems = await fetchWeatherNews(settings.language);
        setNews(newsItems);
      } catch (e) {
        console.error("Failed to load news", e);
      } finally {
        setNewsLoading(false);
      }
    };
    loadNews();
  }, [settings.language]); // Reload news when language changes

  // Load Weather on Settings (Language) Change if city exists
  useEffect(() => {
    if (currentCity) {
      handleSearch(currentCity, true); // Silent update for language change
    }
  }, [settings.language]);

  // Auto-refresh weather every 5 minutes
  useEffect(() => {
    if (!currentCity) return;

    const interval = setInterval(() => {
        handleSearch(currentCity, true);
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [currentCity, settings.language]);

  // Handle Mouse/Touch Parallax Effect
  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!containerRef.current) return;
      
      let clientX, clientY;
      if (typeof TouchEvent !== 'undefined' && e instanceof TouchEvent) {
         clientX = e.touches[0].clientX;
         clientY = e.touches[0].clientY;
      } else {
         clientX = (e as MouseEvent).clientX;
         clientY = (e as MouseEvent).clientY;
      }

      // Normalize coordinates to -1 -> 1 range relative to center
      const x = (clientX / window.innerWidth) * 2 - 1;
      const y = (clientY / window.innerHeight) * 2 - 1;
      
      containerRef.current.style.setProperty('--mouse-x', x.toFixed(3));
      containerRef.current.style.setProperty('--mouse-y', y.toFixed(3));
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
    };
  }, []);

  const handleSearch = async (city: string, isSilent = false) => {
    if (!isSilent) {
        setLoading(true);
        setError(null);
    }
    
    // Update current city immediately so retries/refresh work
    setCurrentCity(city);
    
    try {
      const data = await fetchWeatherData(city, settings.language);
      setWeather(data);
    } catch (err: any) {
      if (!isSilent) {
          // Identify if error is related to quota or rate limit to show specific message
          const isQuotaError = err.message?.includes("quota") || err.message?.includes("Rate Limit");
          const errorMessage = isQuotaError 
             ? err.message 
             : "Unable to fetch weather data. Please check the city name and try again.";

          setError(errorMessage);
          setWeather(null);
          setCurrentCity(null);
      }
    } finally {
      if (!isSilent) setLoading(false);
    }
  };

  const getBackgroundClass = (condition?: string, isDay: boolean = true) => {
    const base = "animate-gradient bg-[length:300%_300%]";

    if (!condition) return `${base} bg-gradient-to-br from-black via-zinc-950 to-neutral-900`;
    
    const lower = condition.toLowerCase();

    // --- NIGHT TIME LOGIC ---
    if (!isDay) {
      if (lower.includes('rain') || lower.includes('storm')) return `${base} bg-gradient-to-br from-gray-900 via-slate-900 to-black`;
      if (lower.includes('cloud')) return `${base} bg-gradient-to-br from-slate-800 via-gray-900 to-slate-950`;
      if (lower.includes('snow')) return `${base} bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950`;
      return `${base} bg-gradient-to-br from-slate-950 via-blue-950 to-black`;
    }

    // --- DAY TIME LOGIC ---
    if (lower.includes('heavy rain') || lower.includes('torrential')) return `${base} bg-gradient-to-br from-slate-700 via-slate-600 to-blue-900`;
    if (lower.includes('rain') || lower.includes('drizzle') || lower.includes('shower')) return `${base} bg-gradient-to-br from-slate-400 via-blue-300 to-slate-500`;
    if (lower.includes('heavy snow') || lower.includes('blizzard')) return `${base} bg-gradient-to-br from-slate-100 via-gray-200 to-slate-300 text-slate-800`;
    if (lower.includes('snow') || lower.includes('flurries')) return `${base} bg-gradient-to-br from-blue-50 via-white to-blue-100 text-slate-800`;
    if (lower.includes('thunder') || lower.includes('storm')) return `${base} bg-gradient-to-br from-slate-800 via-indigo-900 to-gray-900`;
    if (lower.includes('overcast') || lower.includes('heavy cloud')) return `${base} bg-gradient-to-br from-gray-400 via-slate-400 to-gray-500`;
    if (lower.includes('cloud') || lower.includes('partly')) return `${base} bg-gradient-to-br from-sky-300 via-blue-200 to-gray-200`;
    if (lower.includes('fog') || lower.includes('mist') || lower.includes('haze')) return `${base} bg-gradient-to-br from-gray-300 via-slate-200 to-gray-400 text-slate-800`;
    if (lower.includes('sun') || lower.includes('sunny') || lower.includes('clear')) return `${base} bg-gradient-to-br from-sky-400 via-blue-300 to-orange-200`;
    
    return `${base} bg-gradient-to-br from-sky-400 via-blue-400 to-blue-500`;
  };

  const isDay = weather?.isDay ?? true;
  const bgClass = getBackgroundClass(weather?.condition, isDay);
  const isHome = !weather;
  
  const isLightBg = isDay && (
    weather?.condition.toLowerCase().includes('snow') || 
    weather?.condition.toLowerCase().includes('fog') || 
    weather?.condition.toLowerCase().includes('mist')
  );
                    
  const textColor = isLightBg ? 'text-slate-800' : 'text-white';

  return (
    <div ref={containerRef} className={`relative min-h-screen ${bgClass} ${textColor} transition-all duration-1000 ease-in-out overflow-hidden touch-manipulation`}>
      
      {/* Background Effects */}
      <WeatherBackground condition={weather?.condition || ''} isDay={isDay} />

      {/* Main Content */}
      <div className="relative z-10 px-4 pt-[max(2rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] md:py-16">
        
        {/* Settings Button - Top Right */}
        <div className="absolute top-[max(1.5rem,env(safe-area-inset-top))] right-4 md:right-8 z-50">
           <button 
             onClick={() => setIsSettingsOpen(true)}
             className={`p-2.5 rounded-full backdrop-blur-md transition-all duration-300 hover:scale-110 shadow-lg ${isLightBg ? 'bg-white/40 text-slate-800 hover:bg-white/60' : 'bg-white/10 text-white hover:bg-white/20'}`}
             aria-label="Settings"
           >
             <Settings2 className="w-6 h-6" />
           </button>
        </div>

        <div className="max-w-6xl mx-auto flex flex-col items-center">
          
          {/* Header */}
          <header className="mb-8 md:mb-12 text-center space-y-4 mt-8 md:mt-0">
            <div className={`group inline-flex items-center justify-center p-4 rounded-3xl mb-4 md:mb-6 shadow-2xl backdrop-blur-md ring-1 ring-white/20 transition-all duration-500 hover:ring-white/50 hover:shadow-white/20 hover:scale-105 cursor-pointer ${isLightBg ? 'bg-white/60' : 'bg-white/5'}`}>
              <div>
                <Snowflake className={`w-12 h-12 md:w-16 md:h-16 mr-3 md:mr-4 ${isHome ? 'text-white' : (isLightBg ? 'text-blue-500' : 'text-cyan-300')}`} />
              </div>
              <div className="text-left">
                <span className={`block text-2xl md:text-3xl font-bold tracking-tighter bg-clip-text text-transparent ${isHome ? 'bg-gradient-to-r from-white via-gray-200 to-gray-400' : (isLightBg ? 'bg-gradient-to-r from-blue-700 to-blue-900' : 'bg-gradient-to-r from-blue-200 to-white')}`}>
                  Kilma
                </span>
              </div>
            </div>
            <h1 className={`text-3xl md:text-5xl font-bold tracking-tight ${textColor} leading-tight px-2`}>
              Predict the Unpredictable
            </h1>
          </header>

          {/* Search */}
          <div className="w-full flex justify-center mb-6 md:mb-8 z-20">
            <SearchBar onSearch={(city) => handleSearch(city)} isLoading={loading} isLight={isLightBg} />
          </div>

          {/* Content Area */}
          <main className="w-full">
            {error && (
              <div className="w-full max-w-md mx-auto bg-red-500/10 border border-red-500/20 text-red-200 px-6 py-4 rounded-xl text-center backdrop-blur-sm animate-fade-in-up">
                <p>{error}</p>
              </div>
            )}

            {weather && !loading && (
              <WeatherCard data={weather} unit={settings.unit} language={settings.language} />
            )}

            {/* News Section */}
            {!weather && (
              <div className="mt-8 md:mt-12 w-full">
                <NewsSection news={news} isLoading={newsLoading} />
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Settings Modal */}
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        settings={settings}
        onUpdate={setSettings}
      />

    </div>
  );
};

export default App;
