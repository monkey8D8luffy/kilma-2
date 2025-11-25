
import React from 'react';
import { X, Thermometer, Globe } from 'lucide-react';
import { AppSettings, Language, Unit } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdate: (newSettings: AppSettings) => void;
}

const LANGUAGES: { code: Language; name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'ja', name: '日本語' },
  { code: 'zh', name: '中文' },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, settings, onUpdate }) => {
  if (!isOpen) return null;

  const handleUnitChange = (unit: Unit) => {
    onUpdate({ ...settings, unit });
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onUpdate({ ...settings, language: e.target.value as Language });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Content - Premium Frosted Glass Slab */}
      <div className="relative w-full max-w-sm bg-gradient-to-b from-gray-900/80 to-black/90 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-8 text-white overflow-hidden">
        
        {/* Inner Top highlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors text-white/50 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-3xl font-bold mb-10 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">Settings</h2>

        <div className="space-y-10">
          
          {/* Temperature Unit */}
          <div className="space-y-4">
            <div className="flex items-center text-blue-200/80 text-xs font-bold uppercase tracking-widest">
              <Thermometer className="w-4 h-4 mr-2" />
              <span>Temperature Unit</span>
            </div>
            <div className="bg-black/40 rounded-2xl p-1.5 flex border border-white/5 shadow-inner">
              <button
                onClick={() => handleUnitChange('C')}
                className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                  settings.unit === 'C' 
                    ? 'bg-white text-black shadow-lg scale-100' 
                    : 'text-white/40 hover:text-white hover:bg-white/5 scale-95 hover:scale-100'
                }`}
              >
                Celsius (°C)
              </button>
              <button
                onClick={() => handleUnitChange('F')}
                className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                  settings.unit === 'F' 
                    ? 'bg-white text-black shadow-lg scale-100' 
                    : 'text-white/40 hover:text-white hover:bg-white/5 scale-95 hover:scale-100'
                }`}
              >
                Fahrenheit (°F)
              </button>
            </div>
          </div>

          {/* Language */}
          <div className="space-y-4">
            <div className="flex items-center text-blue-200/80 text-xs font-bold uppercase tracking-widest">
              <Globe className="w-4 h-4 mr-2" />
              <span>Language</span>
            </div>
            <div className="relative group">
              <select
                value={settings.language}
                onChange={handleLanguageChange}
                className="w-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl px-5 py-4 text-white appearance-none focus:outline-none focus:ring-1 focus:ring-white/20 transition-all cursor-pointer font-medium tracking-wide shadow-lg"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-zinc-900 text-white py-2">
                    {lang.name}
                  </option>
                ))}
              </select>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-white/30 group-hover:text-white transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-12 flex justify-end">
          <button 
            onClick={onClose}
            className="w-full py-4 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-all shadow-xl shadow-white/5 active:scale-[0.98] tracking-wide"
          >
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  );
};
