
import React, { useMemo } from 'react';

interface WeatherBackgroundProps {
  condition: string;
  isDay: boolean;
}

export const WeatherBackground: React.FC<WeatherBackgroundProps> = ({ condition, isDay }) => {
  const lowerCond = condition?.toLowerCase() || '';

  // --- Logic to select active effects ---
  const isRain = lowerCond.includes('rain') || lowerCond.includes('drizzle') || lowerCond.includes('storm') || lowerCond.includes('shower');
  const isSnow = lowerCond.includes('snow') || lowerCond.includes('ice') || lowerCond.includes('blizzard');
  const isCloudy = lowerCond.includes('cloud') || lowerCond.includes('overcast');
  const isStorm = lowerCond.includes('storm') || lowerCond.includes('thunder');
  const isClear = lowerCond.includes('clear') || lowerCond.includes('sun') || lowerCond.includes('fair');
  const isFog = lowerCond.includes('mist') || lowerCond.includes('fog') || lowerCond.includes('haze');

  // --- Parallax Helper ---
  // Returns a style object that shifts elements based on mouse position (CSS vars --mouse-x, --mouse-y)
  const layerStyle = (depth: number) => ({
    transform: `translate3d(calc(var(--mouse-x, 0) * ${depth}px), calc(var(--mouse-y, 0) * ${depth}px), 0)`,
    transition: 'transform 0.1s ease-out', // Smooths the mouse movement
    willChange: 'transform'
  });

  // --- Particle Generators ---

  // Rain: Multi-layer for depth
  const RainParticles = useMemo(() => {
    // Front layer: Faster, larger, more opaque
    const front = Array.from({ length: 30 }).map((_, i) => (
      <div
        key={`rain-front-${i}`}
        className="absolute top-[-20vh] w-[2px] bg-blue-200 animate-rain-drop opacity-60"
        style={{
          left: `${Math.random() * 100}%`,
          height: `${Math.random() * 15 + 10}vh`,
          animationDuration: `${Math.random() * 0.4 + 0.6}s`,
          animationDelay: `${Math.random() * 2}s`,
        }}
      />
    ));
    // Back layer: Slower, thinner, less opaque
    const back = Array.from({ length: 40 }).map((_, i) => (
      <div
        key={`rain-back-${i}`}
        className="absolute top-[-20vh] w-[1px] bg-blue-100 animate-rain-drop opacity-30"
        style={{
          left: `${Math.random() * 100}%`,
          height: `${Math.random() * 10 + 5}vh`,
          animationDuration: `${Math.random() * 0.5 + 1}s`,
          animationDelay: `${Math.random() * 2}s`,
        }}
      />
    ));
    return [...front, ...back];
  }, []);

  // Snow: Multi-layer depth
  const SnowParticles = useMemo(() => {
    // Front layer
    const front = Array.from({ length: 30 }).map((_, i) => (
      <div
        key={`snow-front-${i}`}
        className="absolute top-[-10vh] rounded-full bg-white blur-[1px] animate-snow-flake"
        style={{
          left: `${Math.random() * 100}%`,
          width: `${Math.random() * 4 + 3}px`,
          height: `${Math.random() * 4 + 3}px`,
          animationDuration: `${Math.random() * 2 + 3}s`,
          animationDelay: `${Math.random() * 5}s`,
          opacity: 0.8
        }}
      />
    ));
    // Back layer
    const back = Array.from({ length: 50 }).map((_, i) => (
      <div
        key={`snow-back-${i}`}
        className="absolute top-[-10vh] rounded-full bg-white blur-[2px] animate-snow-flake"
        style={{
          left: `${Math.random() * 100}%`,
          width: `${Math.random() * 2 + 1}px`,
          height: `${Math.random() * 2 + 1}px`,
          animationDuration: `${Math.random() * 3 + 5}s`,
          animationDelay: `${Math.random() * 5}s`,
          opacity: 0.4
        }}
      />
    ));
    return [...front, ...back];
  }, []);

  // Clouds: Multi-layer for depth
  const CloudParticles = useMemo(() => {
    // Back layer (slow, large)
    const back = Array.from({ length: 3 }).map((_, i) => (
      <div
        key={`cloud-back-${i}`}
        className="absolute rounded-full bg-white/5 blur-3xl animate-cloud-drift"
        style={{
          top: `${Math.random() * 30}%`,
          left: `${-20}%`,
          width: `${Math.random() * 400 + 300}px`,
          height: `${Math.random() * 150 + 100}px`,
          animationDuration: `${Math.random() * 20 + 40}s`,
          animationDelay: `${Math.random() * -20}s`,
        }}
      />
    ));
    // Front layer (faster, smaller details)
    const front = Array.from({ length: 4 }).map((_, i) => (
      <div
        key={`cloud-front-${i}`}
        className="absolute rounded-full bg-white/10 blur-2xl animate-cloud-drift"
        style={{
          top: `${Math.random() * 40 + 10}%`,
          left: `${-20}%`,
          width: `${Math.random() * 200 + 200}px`,
          height: `${Math.random() * 80 + 80}px`,
          animationDuration: `${Math.random() * 15 + 25}s`,
          animationDelay: `${Math.random() * -20}s`,
        }}
      />
    ));
    return [...back, ...front];
  }, []);

  // Stars: Only visible at night when not totally overcast
  const StarParticles = useMemo(() => {
    return Array.from({ length: 60 }).map((_, i) => (
      <div
        key={`star-${i}`}
        className="absolute rounded-full bg-white animate-twinkle"
        style={{
          top: `${Math.random() * 60}%`, // Only in top 60% of screen
          left: `${Math.random() * 100}%`,
          width: `${Math.random() * 2 + 1}px`,
          height: `${Math.random() * 2 + 1}px`,
          opacity: Math.random() * 0.7 + 0.3,
          animationDuration: `${Math.random() * 3 + 2}s`,
          animationDelay: `${Math.random() * 2}s`,
        }}
      />
    ));
  }, []);

  // Sun: Realistic Glow
  const SunEffect = useMemo(() => (
    <div className="absolute top-[-10%] right-[-10%] w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] pointer-events-none">
       {/* Ambient Glow */}
       <div className="w-full h-full bg-radial-gradient from-orange-300/30 to-transparent blur-[100px] animate-pulse-glow" />
       {/* Core */}
       <div className="absolute top-[30%] right-[30%] w-[40%] h-[40%] bg-white/20 rounded-full blur-[60px]" />
       {/* Rays */}
       <div className="absolute inset-0 bg-gradient-radial from-yellow-100/10 to-transparent animate-sun-ray-spin opacity-40 mix-blend-overlay" 
            style={{background: 'conic-gradient(from 0deg, transparent 0deg, rgba(255,200,150,0.1) 20deg, transparent 40deg, rgba(255,200,150,0.1) 60deg, transparent 80deg, rgba(255,200,150,0.1) 100deg, transparent 120deg)'}} 
       />
    </div>
  ), []);

  // Moon: Realistic Glow
  const MoonEffect = useMemo(() => (
    <div className="absolute top-[5%] right-[10%] w-[150px] h-[150px] pointer-events-none">
      <div className="absolute inset-0 rounded-full bg-white/80 shadow-[0_0_80px_rgba(255,255,255,0.4)]" />
      <div className="absolute inset-0 rounded-full bg-white/20 blur-md" />
    </div>
  ), []);

  // --- Lighting & Atmosphere Overlays ---

  // Vignette for depth (always present but subtler on clear days)
  const vignette = "radial-gradient(circle at center, transparent 50%, rgba(0,0,0,0.3) 100%)";
  
  // Dynamic color overlay based on condition
  let lightingOverlay = '';
  if (isDay) {
    if (isClear) lightingOverlay = 'linear-gradient(to bottom right, rgba(255, 220, 150, 0.2), transparent)'; // Warm sunlight
    else if (isCloudy) lightingOverlay = 'linear-gradient(to bottom, rgba(200, 200, 210, 0.2), rgba(100, 100, 110, 0.3))'; // Flat grey light
    else if (isRain || isStorm) lightingOverlay = 'linear-gradient(to bottom, rgba(20, 30, 50, 0.4), rgba(10, 20, 30, 0.6))'; // Dark gloomy
  } else {
    // Night
    lightingOverlay = 'linear-gradient(to bottom, rgba(5, 10, 30, 0.6), rgba(0, 0, 10, 0.8))'; // Deep night blue
  }

  // Determine visibility of elements
  const showSun = isDay && (isClear || (isCloudy && !isRain && !isSnow)); // Sun can peak through clouds
  const showMoon = !isDay && (isClear || (isCloudy && !isRain && !isSnow));
  const showStars = !isDay && isClear;
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      
      {/* 1. Base Sky Elements (Furthest - Low Movement Factor) */}
      <div className="absolute inset-0" style={layerStyle(-15)}>
        {showStars && StarParticles}
        {showSun && SunEffect}
        {showMoon && MoonEffect}
      </div>

      {/* 2. Weather Particles (Mid/Front - Higher Movement Factor for Depth) */}
      
      {/* Clouds - Mid Depth */}
      {(isCloudy || isRain || isSnow || isStorm) && (
        <div className="absolute inset-0" style={layerStyle(-30)}>
          {CloudParticles}
        </div>
      )}
      
      {/* Rain/Snow - Foreground Depth */}
      {(isRain || isStorm) && (
        <div className="absolute inset-0 rotate-12 scale-110" style={layerStyle(-50)}>
           {RainParticles}
        </div>
      )}
      {isSnow && (
        <div className="absolute inset-0" style={layerStyle(-50)}>
           {SnowParticles}
        </div>
      )}
      
      {/* 3. Thunder Flash (No parallax needed, it's a global flash) */}
      {isStorm && <div className="absolute inset-0 bg-white mix-blend-overlay animate-thunder-flash" />}
      
      {/* 4. Fog/Mist Overlay (Foreground - Medium Movement) */}
      {isFog && (
        <div className="absolute bottom-0 left-0 right-0 h-[60vh] bg-gradient-to-t from-white/30 to-transparent pointer-events-none" style={layerStyle(-20)} />
      )}

      {/* 5. Atmosphere & Lighting Overlays (Static, attached to screen/lens) */}
      <div 
        className="absolute inset-0 pointer-events-none mix-blend-overlay transition-colors duration-1000"
        style={{ background: lightingOverlay }}
      />
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ background: vignette }}
      />

    </div>
  );
};
