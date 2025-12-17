import React from 'react';
import { Icons } from './Icons';

interface NavigationProps {
  currentTab: 'itinerary' | 'budget' | 'tools';
  onTabChange: (tab: 'itinerary' | 'budget' | 'tools') => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentTab, onTabChange }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 px-6 py-3 pb-6 flex justify-around items-center z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <button 
        onClick={() => onTabChange('itinerary')}
        className={`flex flex-col items-center gap-1 transition-colors ${currentTab === 'itinerary' ? 'text-yellow-500' : 'text-stone-400'}`}
      >
        <Icons.MapPin size={24} strokeWidth={currentTab === 'itinerary' ? 2.5 : 2} />
        <span className="text-xs font-medium">行程</span>
      </button>
      
      <div className="w-px h-8 bg-stone-200"></div>

      <button 
        onClick={() => onTabChange('budget')}
        className={`flex flex-col items-center gap-1 transition-colors ${currentTab === 'budget' ? 'text-yellow-500' : 'text-stone-400'}`}
      >
        <Icons.Wallet size={24} strokeWidth={currentTab === 'budget' ? 2.5 : 2} />
        <span className="text-xs font-medium">記帳</span>
      </button>

      <div className="w-px h-8 bg-stone-200"></div>

      <button 
        onClick={() => onTabChange('tools')}
        className={`flex flex-col items-center gap-1 transition-colors ${currentTab === 'tools' ? 'text-yellow-500' : 'text-stone-400'}`}
      >
        <Icons.ShoppingBag size={24} strokeWidth={currentTab === 'tools' ? 2.5 : 2} />
        <span className="text-xs font-medium">資訊</span>
      </button>
    </div>
  );
};