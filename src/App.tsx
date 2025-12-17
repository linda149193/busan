import React, { useState, useEffect } from 'react';
import { itineraryData as initialData } from './data';
import { DaySchedule, ItineraryItem } from './types';
import { Navigation } from './components/Navigation';
import { EventCard } from './components/EventCard';
import { WeatherWidget } from './components/WeatherWidget';
import { ToolsView } from './components/ToolsView';
import { BudgetView } from './components/BudgetView';
import { EditItemModal } from './components/EditItemModal';
import { MapView } from './components/MapView';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<'itinerary' | 'budget' | 'tools'>('itinerary');
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [showMap, setShowMap] = useState(false);
  
  // Itinerary State with Persistence
  const [schedules, setSchedules] = useState<DaySchedule[]>(() => {
    const saved = localStorage.getItem('busan_itinerary_v2');
    return saved ? JSON.parse(saved) : initialData;
  });

  // State for user notes on itinerary items (kept separate for quick notes)
  const [itemNotes, setItemNotes] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('busan_item_notes');
    return saved ? JSON.parse(saved) : {};
  });

  // Editing State
  const [editingItem, setEditingItem] = useState<ItineraryItem | null>(null);

  // Persistence Effects
  useEffect(() => {
    localStorage.setItem('busan_itinerary_v2', JSON.stringify(schedules));
  }, [schedules]);

  useEffect(() => {
    localStorage.setItem('busan_item_notes', JSON.stringify(itemNotes));
  }, [itemNotes]);

  // Handlers
  const updateItemNote = (itemId: string, note: string) => {
    setItemNotes(prev => ({
      ...prev,
      [itemId]: note
    }));
  };

  const handleEditClick = (item: ItineraryItem) => {
    setEditingItem(item);
  };

  const handleSaveItem = (updatedItem: ItineraryItem) => {
    setSchedules(prevSchedules => {
      return prevSchedules.map(day => ({
        ...day,
        items: day.items.map(item => 
          item.id === updatedItem.id ? updatedItem : item
        )
      }));
    });
    setEditingItem(null);
  };

  const activeDay = schedules.find(d => d.day === selectedDay) || schedules[0];

  return (
    <div className="min-h-screen bg-cream font-sans text-soft-text selection:bg-yellow-200">
      
      {/* Top Bar / Date Selector (Only visible in Itinerary) */}
      {currentTab === 'itinerary' && (
        <div className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md pt-4 pb-2 px-4 shadow-sm">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h1 className="text-2xl font-bold text-stone-800">顏值升級之旅 🇰🇷</h1>
              <p className="text-sm text-stone-500">12/19 - 12/23 (5天)</p>
            </div>
            <div className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-lg font-bold">
              Day {selectedDay}
            </div>
          </div>
          
          {/* Day Tabs */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {schedules.map((day) => (
              <button
                key={day.day}
                onClick={() => setSelectedDay(day.day)}
                className={`flex-shrink-0 flex flex-col items-center justify-center w-14 h-16 rounded-2xl transition-all ${
                  selectedDay === day.day
                    ? 'bg-soft-yellow-dark text-stone-800 shadow-md scale-105'
                    : 'bg-white text-stone-400 border border-stone-100'
                }`}
              >
                <span className="text-xs font-medium">{day.date}</span>
                <span className={`text-sm font-bold ${selectedDay === day.day ? 'text-stone-900' : 'text-stone-300'}`}>
                  {day.weekday}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="max-w-md mx-auto min-h-screen relative">
        {currentTab === 'itinerary' && (
          <div className="px-4 py-4 pb-24">
            
            {/* Weather Header */}
            <WeatherWidget 
              temp={activeDay.weather.temp} 
              condition={activeDay.weather.condition} 
              rainProb={activeDay.weather.rainProb}
              location="釜山廣域市" 
            />

            {/* Timeline */}
            <div className="relative border-l-2 border-stone-200 ml-5 pl-6 space-y-6">
              {activeDay.items.map((item) => (
                <EventCard 
                  key={item.id} 
                  item={item} 
                  userNote={itemNotes[item.id]}
                  onUpdateNote={(note) => updateItemNote(item.id, note)}
                  onClick={() => handleEditClick(item)}
                />
              ))}
              
              {/* End of Day Marker */}
              <div className="relative">
                <div className="absolute left-[-31px] top-0 w-4 h-4 rounded-full bg-stone-200 z-10"></div>
                <p className="text-sm text-stone-400 italic">晚安，釜山。</p>
              </div>
            </div>

          </div>
        )}
        
        {currentTab === 'budget' && <BudgetView />}
        
        {currentTab === 'tools' && <ToolsView onOpenMap={() => setShowMap(true)} />}
      </main>

      {/* Edit Modal */}
      {editingItem && (
        <EditItemModal 
          item={editingItem}
          isOpen={!!editingItem}
          onClose={() => setEditingItem(null)}
          onSave={handleSaveItem}
        />
      )}

      {/* Map View Overlay */}
      {showMap && <MapView onClose={() => setShowMap(false)} />}

      {/* Bottom Navigation */}
      <Navigation currentTab={currentTab} onTabChange={setCurrentTab} />
      
    </div>
  );
};

export default App;