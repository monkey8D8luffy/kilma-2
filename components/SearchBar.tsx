import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { WeatherLoader } from './WeatherLoader';

interface SearchBarProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
  isLight?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading, isLight = false }) => {
  const [input, setInput] = useState('');
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  const createRipple = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = { x, y, id: Date.now() };
    setRipples((prev) => [...prev, newRipple]);
    
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 800);
  };

  // Premium Glass Theme
  const wrapperClasses = isLight
    ? "bg-gradient-to-r from-white/40 to-white/60 border-white/60 text-slate-800 shadow-lg shadow-black/5"
    : "bg-gradient-to-r from-white/10 to-white/5 border-white/20 text-white shadow-lg shadow-black/10 hover:border-white/30";
  
  const iconClasses = isLight
    ? "text-slate-600 group-focus-within:text-slate-900"
    : "text-gray-300 group-focus-within:text-white";

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md relative group z-30">
      
      <div 
        className={`relative w-full flex items-center border rounded-full backdrop-blur-2xl overflow-hidden transition-all duration-300 ease-out cursor-text ${wrapperClasses} group-hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]`}
        onClick={createRipple}
      >
        {/* Ripples */}
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className="absolute bg-white/20 rounded-full pointer-events-none animate-water-drop"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: 10,
              height: 10,
            }}
          />
        ))}

        {/* Icon */}
        <div className="pl-5 flex items-center pointer-events-none z-10">
          {isLoading ? (
            <WeatherLoader className={`h-5 w-5 ${iconClasses}`} />
          ) : (
            <Search className={`h-5 w-5 transition-colors ${iconClasses}`} />
          )}
        </div>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter city name..."
          className={`block w-full pl-3 pr-24 py-4 text-base bg-transparent outline-none border-none ring-0 placeholder-current z-10 font-medium tracking-wide ${isLight ? 'placeholder-slate-500/70' : 'placeholder-white/40'}`}
          disabled={isLoading}
          autoComplete="off"
        />

        {/* Search Button */}
        <div className="absolute right-2 z-20">
          <button 
            type="submit" 
            className={`px-5 py-2.5 rounded-full transition-all duration-300 shadow-md disabled:opacity-50 disabled:cursor-not-allowed backdrop-blur-md font-bold text-sm active:scale-95 ${isLight ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-white text-black hover:bg-gray-200'}`}
            disabled={isLoading || !input.trim()}
            onClick={(e) => e.stopPropagation()} 
          >
            Search
          </button>
        </div>
      </div>
    </form>
  );
};