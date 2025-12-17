import React from 'react';
import { Icons } from './Icons';

export interface FlightPassProps {
  type: 'DEPARTURE' | 'ARRIVAL';
  date: string;
  flightCode: string;
  fromCode: string;
  fromCity: string;
  toCode: string;
  toCity: string;
  departureTime: string;
  arrivalTime: string;
  terminal?: string;
}

export const BoardingPass: React.FC<FlightPassProps> = ({ 
  type, date, flightCode, fromCode, fromCity, toCode, toCity, departureTime, arrivalTime, terminal 
}) => {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden relative active:scale-[0.99] transition-transform w-full">
      {/* Color Bar */}
      <div className={`h-3 w-full ${type === 'DEPARTURE' ? 'bg-orange-400' : 'bg-blue-500'}`}></div>
      
      {/* Top Section */}
      <div className="p-5 pb-8 relative">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <Icons.Plane className={`${type === 'DEPARTURE' ? 'text-orange-400' : 'text-blue-500'}`} size={20} />
            <span className="font-bold text-stone-700 tracking-wider">TIGER AIR</span>
          </div>
          <span className="text-sm font-bold text-stone-400 bg-stone-100 px-2 py-1 rounded">{flightCode}</span>
        </div>

        <div className="flex justify-between items-end mb-2">
          {/* From Section */}
          <div>
            <div className="text-4xl font-bold text-stone-800 tracking-tighter">{fromCode}</div>
            <div className="text-xs text-stone-400 font-medium mb-2">{fromCity}</div>
            <div className="flex flex-col">
               <span className="text-[10px] text-stone-300 font-bold uppercase tracking-wide">Dep</span>
               <span className="text-xl font-bold text-stone-700 leading-none">{departureTime}</span>
            </div>
          </div>

          {/* Center Graphic */}
          <div className="flex-1 flex flex-col items-center px-4 mb-3">
            <div className="w-full h-px bg-stone-200 relative flex items-center justify-center">
              <Icons.Plane size={14} className="text-stone-300 absolute bg-white px-1 rotate-90" />
            </div>
            <div className="text-[10px] text-stone-400 font-bold mt-2 bg-stone-50 px-2 py-0.5 rounded-full">{date}</div>
          </div>

          {/* To Section */}
          <div className="text-right">
            <div className="text-4xl font-bold text-stone-800 tracking-tighter">{toCode}</div>
            <div className="text-xs text-stone-400 font-medium mb-2">{toCity}</div>
            <div className="flex flex-col items-end">
               <span className="text-[10px] text-stone-300 font-bold uppercase tracking-wide">Arr</span>
               <span className="text-xl font-bold text-stone-700 leading-none">{arrivalTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Perforation Line with Semi-Circles */}
      <div className="relative flex items-center justify-between px-4">
        <div className="absolute left-[-12px] w-6 h-6 bg-[#f5f5f4] rounded-full"></div>
        <div className="w-full border-t-2 border-dashed border-stone-200"></div>
        <div className="absolute right-[-12px] w-6 h-6 bg-[#f5f5f4] rounded-full"></div>
      </div>

      {/* Bottom Section */}
      <div className="p-5 pt-6 bg-stone-50/50">
        <div className="flex justify-between mb-4">
           <div className="flex flex-col">
              <span className="text-[10px] text-stone-400 font-bold uppercase">Terminal</span>
              <span className="font-bold text-stone-700">{terminal || '-'}</span>
           </div>
           <div className="flex flex-col">
              <span className="text-[10px] text-stone-400 font-bold uppercase">Class</span>
              <span className="font-bold text-stone-700">Economy</span>
           </div>
           <div className="flex flex-col text-right">
              <span className="text-[10px] text-stone-400 font-bold uppercase">Gate</span>
              <span className="font-bold text-stone-700">TBD</span>
           </div>
        </div>
        <div className="flex items-center justify-between">
           <div className="flex flex-col">
              <span className="text-[10px] text-stone-400 font-bold uppercase">Passenger</span>
              <span className="font-bold text-stone-700 text-sm">RABBIT & LINDA</span>
           </div>
           <Icons.QrCode className="text-stone-300" size={32} />
        </div>
      </div>
    </div>
  );
};