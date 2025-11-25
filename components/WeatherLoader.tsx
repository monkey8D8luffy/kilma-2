import React, { useState, useEffect } from 'react';
import { Sun, Cloud, CloudRain, Snowflake, CloudLightning, Moon } from 'lucide-react';

interface WeatherLoaderProps {
  className?: string;
}

export const WeatherLoader: React.FC<WeatherLoaderProps> = ({ className }) => {
  const [index, setIndex] = useState(0);
  
  // Array of icons to cycle through
  const icons = [Sun, Cloud, CloudRain, CloudLightning, Snowflake, Moon];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % icons.length);
    }, 600); // Speed of icon change
    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = icons[index];

  return (
    <div className={`${className} flex items-center justify-center`}>
      <CurrentIcon className="w-full h-full animate-fade-in drop-shadow-sm" key={index} />
    </div>
  );
};