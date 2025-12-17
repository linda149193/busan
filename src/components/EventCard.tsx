import React, { useState } from 'react';
import { ItineraryItem, Category } from '../types';
import { Icons } from './Icons';
import { BoardingPass } from './BoardingPass';

interface EventCardProps {
  item: ItineraryItem;
  userNote?: string;
  onUpdateNote?: (note: string) => void;
  onClick?: () => void;
}

export const EventCard: React.FC<EventCardProps> = ({ item, userNote, onUpdateNote, onClick }) => {
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [noteContent, setNoteContent] = useState(userNote || '');

  const getCategoryStyles = (cat: Category) => {
    switch (cat) {
      case Category.FOOD:
        return { bg: 'bg-orange-50', border: 'border-orange-100', icon: <Icons.Utensils size={18} className="text-orange-500" /> };
      case Category.SIGHTSEEING:
        return { bg: 'bg-green-50', border: 'border-green-100', icon: <Icons.Camera size={18} className="text-green-500" /> };
      case Category.TRANSPORT:
        return { bg: 'bg-blue-50', border: 'border-blue-100', icon: <Icons.Car size={18} className="text-blue-500" /> };
      case Category.SHOPPING:
        return { bg: 'bg-pink-50', border: 'border-pink-100', icon: <Icons.ShoppingBag size={18} className="text-pink-500" /> };
      case Category.HOTEL:
        return { bg: 'bg-purple-50', border: 'border-purple-100', icon: <Icons.Bed size={18} className="text-purple-500" /> };
      default:
        return { bg: 'bg-stone-50', border: 'border-stone-100', icon: <Icons.MapPin size={18} className="text-stone-500" /> };
    }
  };

  const handleSaveNote = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click
    if (onUpdateNote) {
      onUpdateNote(noteContent);
    }
    setIsEditingNote(false);
  };

  const handleCardClick = () => {
    if (onClick && !isEditingNote) {
      onClick();
    }
  };

  const styles = getCategoryStyles(item.category);

  // If item contains flight details, render Boarding Pass Style
  if (item.flight) {
    return (
      <div className="relative mb-6" onClick={handleCardClick}>
        {/* Time Line Connector for Flight */}
        <div className="absolute left-[-20px] top-10 w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow-sm z-10"></div>
        
        {/* Edit Hint */}
        <div className="absolute top-2 right-2 z-10 opacity-0 active:opacity-100 transition-opacity">
           <div className="bg-stone-800/80 text-white text-[10px] px-2 py-1 rounded-full">編輯</div>
        </div>

        <BoardingPass 
          type={item.flight.type}
          date={item.flight.dateDisplay || ''}
          flightCode={item.flight.number}
          fromCode={item.flight.fromCode}
          fromCity={item.flight.fromCity}
          toCode={item.flight.toCode}
          toCity={item.flight.toCity}
          departureTime={item.time}
          arrivalTime={item.flight.arrivalTime || ''}
          terminal={item.flight.terminal}
        />

        {/* Notes for Flight if needed */}
        {userNote && (
           <div 
             className="mt-2 ml-2 bg-yellow-100/60 p-2 rounded-lg border border-yellow-200/50 text-xs text-stone-600 inline-block relative cursor-pointer" 
             onClick={(e) => { e.stopPropagation(); setIsEditingNote(true); }}
           >
             <div className="font-handwriting whitespace-pre-wrap">{userNote}</div>
           </div>
        )}
      </div>
    );
  }

  // Default Card Render
  return (
    <div 
      onClick={handleCardClick}
      className={`relative rounded-2xl p-4 mb-3 border ${styles.bg} ${styles.border} shadow-sm transition-all active:scale-[0.98] cursor-pointer group`}
    >
      {/* Time Line Connector */}
      <div className="absolute left-[-20px] top-6 w-3 h-3 rounded-full bg-yellow-400 border-2 border-white shadow-sm z-10"></div>
      
      {/* Visual Indicator for Clickable */}
      <div className="absolute top-3 right-3 opacity-0 group-active:opacity-100 transition-opacity">
         <Icons.ArrowRight size={14} className="text-stone-300" />
      </div>

      <div className="flex items-start gap-3 pointer-events-none"> {/* content pointer-events-none to prevent text selection while clicking card */}
        <div className="mt-1 p-2 bg-white rounded-xl shadow-sm">
          {styles.icon}
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-stone-800 text-lg leading-tight">{item.title}</h3>
            <span className="text-sm font-semibold text-stone-500 bg-white/50 px-2 py-0.5 rounded-md">{item.time}</span>
          </div>
          
          <div className="text-sm text-stone-500 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="flex items-center gap-1">
               <Icons.MapPin size={12} />
               {item.location}
            </span>
            {item.openingHours && (
              <span className="flex items-center gap-1 text-stone-400">
                <Icons.Clock size={12} />
                {item.openingHours}
              </span>
            )}
          </div>

          {item.description && (
            <p className="text-sm text-stone-600 mt-2 leading-relaxed">
              {item.description}
            </p>
          )}

          {/* AI Guide Tags */}
          <div className="flex flex-wrap gap-2 mt-3">
            {item.isMustEat && (
              <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1">
                <Icons.Utensils size={10} /> 必吃美食
              </span>
            )}
            {item.isMustBuy && (
              <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1">
                <Icons.ShoppingBag size={10} /> 必買清單
              </span>
            )}
            {item.bookingCode && (
              <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1">
                <Icons.Ticket size={10} /> 預約: {item.bookingCode}
              </span>
            )}
             {item.tags?.map(tag => (
              <span key={tag} className="bg-white/60 text-stone-500 border border-stone-200 text-xs px-2 py-1 rounded-full">
                #{tag}
              </span>
            ))}
          </div>

          {item.notes && (
            <div className="mt-3 bg-white/60 p-2 rounded-lg text-xs text-stone-500 border border-stone-100 flex gap-2">
              <Icons.Info size={14} className="flex-shrink-0 mt-0.5 text-stone-400" />
              {item.notes}
            </div>
          )}
        </div>
      </div>

      {/* User Note Section - Interactive Area needs pointer-events-auto */}
      <div className="mt-4 pt-3 border-t border-stone-200/50 pointer-events-auto" onClick={(e) => e.stopPropagation()}>
            {!isEditingNote && !userNote && (
               <button 
                 onClick={() => setIsEditingNote(true)}
                 className="flex items-center gap-1.5 text-xs text-stone-400 hover:text-stone-600 bg-white/50 px-3 py-1.5 rounded-full border border-stone-100 shadow-sm transition-colors"
               >
                 <Icons.Camera size={12} className="text-stone-400" />
                 <span>新增備註...</span>
               </button>
            )}

            {!isEditingNote && userNote && (
              <div 
                onClick={() => setIsEditingNote(true)}
                className="bg-yellow-100/60 p-3 rounded-lg border border-yellow-200/50 text-sm text-stone-600 relative cursor-pointer hover:bg-yellow-100 transition-colors"
              >
                <div className="absolute top-[-6px] left-[10px] w-2 h-4 bg-yellow-200/50 opacity-50 -rotate-12"></div>
                <div className="font-handwriting whitespace-pre-wrap">{userNote}</div>
                <div className="text-[10px] text-yellow-600/50 text-right mt-1">點擊編輯</div>
              </div>
            )}

            {isEditingNote && (
              <div className="bg-white p-2 rounded-xl border border-stone-200 shadow-sm">
                <textarea
                  autoFocus
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="寫點什麼..."
                  className="w-full text-sm p-2 bg-stone-50 rounded-lg outline-none focus:bg-white transition-colors resize-none"
                  rows={2}
                />
                <div className="flex justify-end gap-2 mt-2">
                   <button 
                     onClick={() => setIsEditingNote(false)}
                     className="text-xs text-stone-400 px-3 py-1"
                   >
                     取消
                   </button>
                   <button 
                     onClick={handleSaveNote}
                     className="text-xs bg-yellow-400 text-stone-800 font-bold px-3 py-1 rounded-lg shadow-sm"
                   >
                     儲存
                   </button>
                </div>
              </div>
            )}
      </div>

    </div>
  );
};