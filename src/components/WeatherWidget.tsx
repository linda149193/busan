import React from 'react';
import { Icons } from './Icons';

interface WeatherWidgetProps {
  temp: string;
  condition: 'Sunny' | 'Cloudy' | 'Rainy' | 'Windy';
  rainProb: string;
  location: string;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ temp, condition, rainProb, location }) => {
  const getIcon = () => {
    switch (condition) {
      case 'Sunny': return <Icons.Sun className="text-orange-400" size={24} />;
      case 'Cloudy': return <Icons.CloudSun className="text-gray-400" size={24} />;
      case 'Rainy': return <Icons.CloudRain className="text-blue-400" size={24} />;
      case 'Windy': return <Icons.Wind className="text-teal-400" size={24} />;
      default: return <Icons.Sun className="text-orange-400" size={24} />;
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-between shadow-sm border border-stone-100 mb-4">
      <div className="flex items-center gap-3">
        {getIcon()}
        <div>
          <div className="text-sm text-stone-500 font-medium">今日天氣預報</div>
          <div className="flex items-center gap-2 mt-0.5">
             <div className="text-xs text-stone-400">{location}</div>
             {rainProb && (
               <div className="flex items-center gap-1 text-xs text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full font-medium">
                 <Icons.Umbrella size={10} />
                 <span>{rainProb}</span>
               </div>
             )}
          </div>
        </div>
      </div>
      <div className="text-2xl font-bold text-stone-700">{temp}</div>
    </div>
  );
};