
import React from 'react';
import { NewsItem } from '../types';
import { ExternalLink, Globe, AlertTriangle, CloudRain, Sun, Snowflake } from 'lucide-react';

interface NewsSectionProps {
  news: NewsItem[];
  isLoading: boolean;
}

const getCategoryImage = (category: string) => {
  const c = category.toLowerCase();
  
  if (c.includes('storm') || c.includes('thunder') || c.includes('cyclone') || c.includes('hurricane')) {
    return 'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?auto=format&fit=crop&w=800&q=80'; 
  }
  if (c.includes('heat') || c.includes('sun') || c.includes('hot') || c.includes('drought') || c.includes('fire')) {
    return 'https://images.unsplash.com/photo-1504370805625-d32c54b16100?auto=format&fit=crop&w=800&q=80';
  }
  if (c.includes('cold') || c.includes('snow') || c.includes('ice') || c.includes('freeze') || c.includes('blizzard')) {
    return 'https://images.unsplash.com/photo-1476900543704-4312b78632f8?auto=format&fit=crop&w=800&q=80'; 
  }
  if (c.includes('rain') || c.includes('flood') || c.includes('wet') || c.includes('monsoon')) {
    return 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=800&q=80'; 
  }
  
  return 'https://images.unsplash.com/photo-1590055531615-f16d36ffe8ec?auto=format&fit=crop&w=800&q=80';
};

const getCategoryIcon = (category: string) => {
  const c = category.toLowerCase();
  if (c.includes('storm')) return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
  if (c.includes('heat')) return <Sun className="w-4 h-4 text-orange-400" />;
  if (c.includes('cold') || c.includes('snow')) return <Snowflake className="w-4 h-4 text-blue-200" />;
  if (c.includes('rain')) return <CloudRain className="w-4 h-4 text-blue-400" />;
  return <Globe className="w-4 h-4 text-gray-300" />;
};

export const NewsSection: React.FC<NewsSectionProps> = ({ news, isLoading }) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1590055531615-f16d36ffe8ec?auto=format&fit=crop&w=800&q=80';
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-5xl mx-auto mt-16 px-4">
        <h2 className="text-xl font-semibold mb-6 text-white/80 flex items-center">
          <Globe className="mr-2 h-5 w-5" /> Global Weather Updates
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-72 rounded-[2rem] bg-white/5 animate-pulse border border-white/5 backdrop-blur-sm" />
          ))}
        </div>
      </div>
    );
  }

  if (news.length === 0) return null;

  return (
    <div className="w-full max-w-5xl mx-auto mt-16 px-4 pb-12">
      <h2 className="text-xl font-semibold mb-6 text-white/80 flex items-center tracking-wide">
        <Globe className="mr-2 h-5 w-5" /> Global Weather Updates
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {news.map((item, index) => (
          <a 
            key={index} 
            href={item.url || '#'} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-2xl border border-white/10 
                     transition-all duration-500 hover:scale-[1.02] hover:border-white/20 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]"
          >
            {/* Image Container */}
            <div className="relative h-48 w-full overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-80" />
              <img 
                src={getCategoryImage(item.category)} 
                alt={item.headline}
                onError={handleImageError}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0"
              />
              <div className="absolute top-4 left-4 z-20">
                <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-black/40 backdrop-blur-md text-white border border-white/20 shadow-lg">
                  {getCategoryIcon(item.category)}
                  <span className="ml-2 uppercase tracking-widest">{item.category}</span>
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-grow p-6">
              <div className="flex items-center text-xs text-blue-200 mb-2 font-bold uppercase tracking-widest">
                {item.location}
              </div>
              <h3 className="text-lg font-bold text-white mb-3 leading-tight line-clamp-2 group-hover:text-blue-100 transition-colors">
                {item.headline}
              </h3>
              <p className="text-white/60 text-sm line-clamp-3 mb-4 flex-grow font-light leading-relaxed">
                {item.summary}
              </p>
              
              <div className="mt-auto flex items-center text-xs text-white/40 group-hover:text-white transition-colors uppercase font-bold tracking-wider">
                <span>Read Full Story</span>
                <ExternalLink className="ml-2 w-3 h-3" />
              </div>
            </div>
            
            {/* Shine effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </a>
        ))}
      </div>
    </div>
  );
};
