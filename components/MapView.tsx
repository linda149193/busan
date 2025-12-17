import React, { useState, useRef } from 'react';
import { itineraryData } from '../data';
import { Icons } from './Icons';

// Station Data Structure
interface Station {
  id: string;
  name: string;
  nameKr: string;
  line: '1' | '2' | '3' | '4' | 'LRT' | 'Donghae';
  x: number;
  y: number;
  isTransfer?: boolean;
  align?: 'top' | 'bottom' | 'left' | 'right'; // Label alignment
  nearby?: string[]; // IDs of itinerary items nearby
}

// Full Topological Map Data
// Coordinates are based on a 160x200 grid for vertical layout friendliness
const stations: Station[] = [
  // --- Line 1 (Orange) Vertical Spine ---
  { id: '101', name: '多大浦海水浴場', nameKr: '다대포해수욕장', line: '1', x: 20, y: 170, align: 'bottom' },
  { id: '102', name: '多大浦港', nameKr: '다대포항', line: '1', x: 28, y: 170, align: 'top' },
  { id: '109', name: '土城', nameKr: '토성', line: '1', x: 45, y: 155, nearby: ['5-3'], align: 'left' }, // Gamcheon
  { id: '110', name: '扎嘎其', nameKr: '자갈치', line: '1', x: 50, y: 150, nearby: ['3-4', '5-2'], align: 'right' },
  { id: '111', name: '南浦', nameKr: '남포', line: '1', x: 50, y: 145, nearby: ['3-1', '3-2', '3-3', '5-4'], align: 'right' },
  { id: '112', name: '中央', nameKr: '중앙', line: '1', x: 50, y: 140, align: 'right' },
  { id: '113', name: '釜山站', nameKr: '부산역', line: '1', x: 50, y: 130, nearby: ['5-1'], align: 'right' },
  { id: '114', name: '草梁', nameKr: '초량', line: '1', x: 50, y: 125, align: 'right' },
  { id: '119', name: '西面', nameKr: '서면', line: '1', x: 50, y: 90, isTransfer: true, nearby: ['1-4', '2-1'], align: 'right' }, // Transfer L2
  { id: '123', name: '蓮山', nameKr: '연산', line: '1', x: 50, y: 60, isTransfer: true, align: 'right' }, // Transfer L3
  { id: '124', name: '教大', nameKr: '교대', line: '1', x: 50, y: 50, isTransfer: true, align: 'right' }, // Transfer Donghae
  { id: '125', name: '東萊', nameKr: '동래', line: '1', x: 50, y: 40, isTransfer: true, align: 'right' }, // Transfer L4
  { id: '134', name: '老圃', nameKr: '노포', line: '1', x: 50, y: 10, align: 'right' },

  // --- Line 2 (Green) Horizontal-ish ---
  { id: '201', name: '萇山', nameKr: '장산', line: '2', x: 130, y: 75, align: 'top' },
  { id: '202', name: '中洞', nameKr: '중동', line: '2', x: 122, y: 75, nearby: ['4-2', '4-3'], align: 'top' }, // Cheongsapo
  { id: '203', name: '海雲台', nameKr: '해운대', line: '2', x: 114, y: 75, nearby: ['2-3', '2-5', '4-1'], align: 'top' },
  { id: '204', name: '冬柏', nameKr: '동백', line: '2', x: 106, y: 75, nearby: ['2-2', '2-4'], align: 'top' },
  { id: '205', name: 'BEXCO', nameKr: '벡스코', line: '2', x: 98, y: 75, isTransfer: true, align: 'top' }, // Transfer Donghae
  { id: '206', name: 'Centum City', nameKr: '센텀시티', line: '2', x: 90, y: 75, nearby: ['4-5', '4-6'], align: 'top' },
  { id: '208', name: '水營', nameKr: '수영', line: '2', x: 74, y: 75, isTransfer: true, align: 'top' }, // Transfer L3
  { id: '209', name: '廣安', nameKr: '광안', line: '2', x: 68, y: 80, align: 'bottom' },
  { id: '212', name: '慶星大', nameKr: '경성대', line: '2', x: 60, y: 85, align: 'bottom' },
  { id: '218', name: '田浦', nameKr: '전포', line: '2', x: 56, y: 90, nearby: ['2-1'], align: 'top' },
  { id: '219', name: '西面', nameKr: '서면', line: '2', x: 50, y: 90, isTransfer: true, align: 'right' }, // Shared Node
  { id: '227', name: '沙上', nameKr: '사상', line: '2', x: 20, y: 90, isTransfer: true, align: 'bottom' }, // Transfer LRT
  { id: '233', name: '德川', nameKr: '덕천', line: '2', x: 20, y: 45, isTransfer: true, align: 'left' }, // Transfer L3
  { id: '243', name: '梁山', nameKr: '양산', line: '2', x: 20, y: 10, align: 'left' },

  // --- Line 3 (Brown) U-Shape ---
  { id: '301', name: '水營', nameKr: '수영', line: '3', x: 74, y: 75, isTransfer: true, align: 'top' }, // Shared Node
  { id: '305', name: '蓮山', nameKr: '연산', line: '3', x: 50, y: 60, isTransfer: true, align: 'right' }, // Shared Node
  { id: '308', name: '美南', nameKr: '미남', line: '3', x: 40, y: 40, isTransfer: true, align: 'bottom' }, // Transfer L4
  { id: '313', name: '德川', nameKr: '덕천', line: '3', x: 20, y: 45, isTransfer: true, align: 'left' }, // Shared Node
  { id: '317', name: '大渚', nameKr: '대저', line: '3', x: 10, y: 55, isTransfer: true, align: 'left' }, // Transfer LRT

  // --- Line 4 (Blue) ---
  { id: '401', name: '美南', nameKr: '미남', line: '4', x: 40, y: 40, isTransfer: true, align: 'bottom' }, // Shared Node
  { id: '402', name: '東萊', nameKr: '동래', line: '4', x: 50, y: 40, isTransfer: true, align: 'right' }, // Shared Node
  { id: '408', name: '盤松', nameKr: '반송', line: '4', x: 80, y: 30, align: 'top' },
  { id: '414', name: '安平', nameKr: '안평', line: '4', x: 90, y: 30, align: 'right' },

  // --- Busan-Gimhae LRT (Purple) ---
  { id: 'L01', name: '沙上', nameKr: '사상', line: 'LRT', x: 20, y: 90, isTransfer: true, align: 'bottom' }, // Shared Node
  { id: 'L04', name: '金海機場', nameKr: '김해공항', line: 'LRT', x: 10, y: 75, nearby: ['1-1', '1-2', '5-5'], align: 'left' },
  { id: 'L07', name: '大渚', nameKr: '대저', line: 'LRT', x: 10, y: 55, isTransfer: true, align: 'left' }, // Shared Node
  { id: 'L21', name: '加耶大', nameKr: '가야대', line: 'LRT', x: 5, y: 35, align: 'left' },

  // --- Donghae Line (Dark Blue) ---
  { id: 'D01', name: '釜田', nameKr: '부전', line: 'Donghae', x: 50, y: 80, align: 'right' }, // Near Seomyeon but distinct
  { id: 'D04', name: '教大', nameKr: '교대', line: 'Donghae', x: 50, y: 50, isTransfer: true, align: 'right' }, // Shared Node
  { id: 'D06', name: 'BEXCO', nameKr: '벡스코', line: 'Donghae', x: 98, y: 75, isTransfer: true, align: 'top' }, // Shared Node
  { id: 'D07', name: '新海雲台', nameKr: '신해운대', line: 'Donghae', x: 110, y: 60, align: 'top' },
  { id: 'D09', name: '奧西利亞', nameKr: '오시리아', line: 'Donghae', x: 125, y: 50, nearby: ['4-4'], align: 'top' }, // Luge/Lotte World
  { id: 'D10', name: '機張', nameKr: '기장', line: 'Donghae', x: 135, y: 40, align: 'right' },
  { id: 'D13', name: '日光', nameKr: '일광', line: 'Donghae', x: 140, y: 30, align: 'right' },
];

export const MapView: React.FC = () => {
  const [selectedStationId, setSelectedStationId] = useState<string | null>(null);
  const [scale, setScale] = useState(0.8);
  const [position, setPosition] = useState({ x: -20, y: -40 });
  const [isDragging, setIsDragging] = useState(false);
  const [lastPosition, setLastPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Interaction Handlers (Same as before but tuned for larger map)
  const handleWheel = (e: React.WheelEvent) => {
    e.stopPropagation();
    const newScale = Math.min(Math.max(0.4, scale - e.deltaY * 0.001), 3);
    setScale(newScale);
  };
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setLastPosition({ x: e.clientX, y: e.clientY });
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - lastPosition.x;
    const deltaY = e.clientY - lastPosition.y;
    setPosition({ x: position.x + deltaX, y: position.y + deltaY });
    setLastPosition({ x: e.clientX, y: e.clientY });
  };
  const handleMouseUp = () => setIsDragging(false);
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setLastPosition({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    }
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - lastPosition.x;
    const deltaY = e.touches[0].clientY - lastPosition.y;
    setPosition({ x: position.x + deltaX, y: position.y + deltaY });
    setLastPosition({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };
  const handleTouchEnd = () => setIsDragging(false);
  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.3, 3));
  const handleZoomOut = () => setScale(prev => Math.max(prev - 0.3, 0.4));

  // Style Helpers
  const getLineColor = (line: string) => {
    switch (line) {
      case '1': return '#F06A00'; // Orange
      case '2': return '#009D3E'; // Green
      case '3': return '#D99B73'; // Brown
      case '4': return '#006DC8'; // Blue
      case 'LRT': return '#8652A1'; // Purple
      case 'Donghae': return '#003DA5'; // Navy
      default: return '#999';
    }
  };

  const activeStation = selectedStationId ? stations.find(s => s.id === selectedStationId) : null;
  const relatedItems = activeStation && activeStation.nearby 
    ? itineraryData.flatMap(d => d.items.map(i => ({...i, day: d.day}))).filter(i => activeStation.nearby?.includes(i.id))
    : [];

  return (
    <div className="h-screen bg-stone-50 relative overflow-hidden font-sans select-none">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-4 z-20 bg-gradient-to-b from-stone-50/90 to-transparent pointer-events-none">
        <h1 className="text-2xl font-bold text-stone-800 tracking-tight">BUSAN METRO 🚇</h1>
        <p className="text-xs text-stone-500 font-bold">全路網圖・雙指縮放查看細節</p>
      </div>

      {/* Zoom Controls */}
      <div className="absolute top-20 right-4 z-30 flex flex-col gap-2">
        <button onClick={handleZoomIn} className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center text-stone-600 font-bold border border-stone-200 active:bg-stone-100">+</button>
        <button onClick={handleZoomOut} className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center text-stone-600 font-bold border border-stone-200 active:bg-stone-100">-</button>
      </div>

      {/* Map Area */}
      <div 
        ref={containerRef}
        className="absolute inset-0 w-full h-full cursor-move touch-none"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ backgroundImage: 'radial-gradient(#E5E7EB 1px, transparent 1px)', backgroundSize: '20px 20px' }}
      >
        <div 
          className="w-full h-full transition-transform duration-75 ease-linear origin-center"
          style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${scale})` }}
        >
           <svg className="w-full h-full" viewBox="0 0 160 200" preserveAspectRatio="xMidYMid meet">
              
              {/* === PATHS (Lines) === */}
              {/* Note: Coordinates match station positions manually aligned for topological beauty */}

              {/* Line 1 (Orange) */}
              <path d="M 50 10 L 50 155 Q 50 170 35 170 L 20 170" fill="none" stroke="#F06A00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              
              {/* Line 2 (Green) */}
              <path d="M 20 10 L 20 90 L 50 90 L 74 75 L 98 75 L 130 75" fill="none" stroke="#009D3E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>

              {/* Line 3 (Brown) */}
              <path d="M 74 75 L 74 65 L 50 60 L 40 40 L 20 45 L 10 55" fill="none" stroke="#D99B73" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>

              {/* Line 4 (Blue) */}
              <path d="M 40 40 L 50 40 L 60 30 L 90 30" fill="none" stroke="#006DC8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>

              {/* LRT (Purple) */}
              <path d="M 20 90 L 10 75 L 10 55 L 5 35" fill="none" stroke="#8652A1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>

              {/* Donghae (Navy) */}
              <path d="M 50 80 L 50 50 L 70 50 L 98 75 L 110 60 L 125 50 L 140 30" fill="none" stroke="#003DA5" strokeWidth="2" strokeDasharray="1.5,0.5" strokeLinecap="round" strokeLinejoin="round"/>


              {/* === STATIONS === */}
              {stations.map(station => {
                const isSelected = selectedStationId === station.id;
                const color = getLineColor(station.line);
                
                // Label positioning
                let textX = station.x;
                let textY = station.y;
                let textAnchor: "start" | "middle" | "end" = "middle";
                const offset = station.isTransfer ? 6 : 4;

                if (station.align === 'left') { textX -= offset; textAnchor = "end"; textY += 1; }
                if (station.align === 'right') { textX += offset; textAnchor = "start"; textY += 1; }
                if (station.align === 'top') { textY -= offset; }
                if (station.align === 'bottom') { textY += offset + 3; }

                return (
                  <g 
                    key={station.id} 
                    onClick={(e) => { e.stopPropagation(); setSelectedStationId(station.id); }}
                    onTouchEnd={(e) => { e.stopPropagation(); setSelectedStationId(station.id); }}
                    className="cursor-pointer hover:opacity-70"
                  >
                    {/* Transfer Ring */}
                    {station.isTransfer && (
                        <circle cx={station.x} cy={station.y} r={3.5} fill="white" stroke="black" strokeWidth="0.5" />
                    )}
                    
                    {/* Station Dot */}
                    <circle 
                      cx={station.x} 
                      cy={station.y} 
                      r={station.isTransfer ? 2 : 1.5} 
                      fill="white" 
                      stroke={color} 
                      strokeWidth={isSelected ? 1.5 : 1}
                      className={isSelected ? "drop-shadow-sm" : ""}
                    />
                    
                    {/* Labels */}
                    <g transform={`translate(${textX}, ${textY})`}>
                       <text 
                         textAnchor={textAnchor}
                         className={`text-[2px] font-bold fill-stone-700 ${isSelected ? 'fill-black text-[2.5px]' : ''}`}
                         style={{ textShadow: '0 0 2px white' }}
                       >
                         {station.name}
                       </text>
                       <text 
                         y="2.2"
                         textAnchor={textAnchor}
                         className={`text-[1.5px] fill-stone-500`}
                         style={{ textShadow: '0 0 2px white' }}
                       >
                         {station.nameKr}
                       </text>
                    </g>
                  </g>
                );
              })}
           </svg>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-24 right-4 bg-white/95 p-3 rounded-2xl shadow-sm border border-stone-100 text-[10px] gap-1.5 flex flex-col items-start z-10 backdrop-blur-sm">
         <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#F06A00] rounded-full"></span>
            <span className="text-stone-600 font-bold">1號線</span>
         </div>
         <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#009D3E] rounded-full"></span>
            <span className="text-stone-600 font-bold">2號線</span>
         </div>
         <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#D99B73] rounded-full"></span>
            <span className="text-stone-600 font-bold">3號線</span>
         </div>
         <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#006DC8] rounded-full"></span>
            <span className="text-stone-600 font-bold">4號線</span>
         </div>
         <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#8652A1] rounded-full"></span>
            <span className="text-stone-600 font-bold">輕軌</span>
         </div>
         <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#003DA5] rounded-full"></span>
            <span className="text-stone-600 font-bold">東海線</span>
         </div>
      </div>

      {/* Station Details Popup */}
      {activeStation && (
        <div className="absolute bottom-24 left-4 right-4 bg-white/95 backdrop-blur-md rounded-3xl p-5 shadow-xl border border-stone-100 animate-in slide-in-from-bottom-10 fade-in duration-300 z-40">
           <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                 <div 
                   className="w-10 h-10 rounded-2xl flex items-center justify-center text-white font-bold text-sm shadow-sm"
                   style={{ backgroundColor: getLineColor(activeStation.line) }}
                 >
                    {activeStation.line === 'LRT' ? 'L' : activeStation.line === 'Donghae' ? 'D' : activeStation.line}
                 </div>
                 <div>
                    <h3 className="font-bold text-lg text-stone-800 leading-none">
                        {activeStation.name} 
                    </h3>
                    <p className="text-sm font-medium text-stone-400 mt-1">{activeStation.nameKr}</p>
                 </div>
              </div>
              <button onClick={() => setSelectedStationId(null)} className="p-1.5 bg-stone-100 hover:bg-stone-200 rounded-full text-stone-400 transition-colors">
                  <Icons.Circle size={18} className="fill-stone-200 text-stone-400" />
              </button>
           </div>
           
           <div className="border-t border-stone-100 pt-3">
              <h4 className="text-[10px] font-bold text-stone-400 mb-2 uppercase tracking-wide flex items-center gap-1">
                <Icons.MapPin size={10} /> 附近行程
              </h4>
              {relatedItems.length > 0 ? (
                  <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                      {relatedItems.map(item => (
                          <div key={item.id} className="flex-shrink-0 w-36 bg-stone-50 p-2.5 rounded-xl border border-stone-100 active:scale-95 transition-transform">
                              <span className="text-[10px] bg-white border border-stone-200 px-1.5 py-0.5 rounded-md text-stone-400 mb-1 inline-block font-mono">Day {item.day}</span>
                              <div className="text-sm font-bold text-stone-700 truncate">{item.title}</div>
                              <div className="text-[10px] text-stone-400 truncate mt-0.5">
                                {item.category === 'FOOD' ? '美食' : item.category === 'SHOPPING' ? '購物' : '景點'} 
                                {item.isMustEat && '・必吃'}
                              </div>
                          </div>
                      ))}
                  </div>
              ) : (
                  <p className="text-xs text-stone-400 bg-stone-50 p-2 rounded-lg text-center">此站點附近未安排主要行程</p>
              )}
           </div>
        </div>
      )}
    </div>
  );
};