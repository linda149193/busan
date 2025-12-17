import React, { useState, useEffect } from 'react';
import { Icons } from './Icons';
import { BoardingPass } from './BoardingPass';

interface ToolsViewProps {
  onOpenMap: () => void;
}

// Default packing list
const initialPackingList = [
  { category: '重要證件', items: ['護照 (效期6個月以上)', 'WOWPASS / T-money', '網卡 / eSIM', '現金 (韓幣/美金)', '信用卡 (海外回饋高)'] },
  { category: '衣物 (冬季)', items: ['羽絨外套', '發熱衣/褲', '圍巾/手套/毛帽', '好走的鞋', '換洗衣物'] },
  { category: '電子產品', items: ['轉接頭 (韓國圓孔)', '行動電源', '充電線', '相機/腳架'] },
  { category: '生活用品', items: ['個人盥洗/化妝品', '常備藥品 (胃藥/感冒)', '雨具 (摺疊傘)', '暖暖包'] }
];

export const ToolsView: React.FC<ToolsViewProps> = ({ onOpenMap }) => {
  // Packing List State
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('busan_packing_list');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('busan_packing_list', JSON.stringify(checkedItems));
  }, [checkedItems]);

  const toggleItem = (item: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  return (
    <div className="pb-24 pt-6 px-4 font-sans">
      <h1 className="text-3xl font-bold text-stone-800 mb-8 pl-2 tracking-tight">旅途資訊 🧳</h1>

      {/* Metro Map Banner */}
      <button 
        onClick={onOpenMap}
        className="w-full bg-gradient-to-r from-stone-800 to-stone-700 rounded-[2rem] p-5 shadow-lg shadow-stone-300/50 mb-8 flex items-center justify-between group active:scale-[0.98] transition-all"
      >
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white backdrop-blur-sm group-hover:bg-white/20 transition-colors">
              <Icons.Map size={24} />
           </div>
           <div className="text-left">
              <div className="text-white font-bold text-lg">釜山地鐵全圖</div>
              <div className="text-stone-300 text-xs mt-0.5">點擊查看路線與轉乘</div>
           </div>
        </div>
        <Icons.ArrowRight className="text-white/50" />
      </button>

      {/* Flight Section */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4 pl-2">
            <div className="p-1.5 bg-blue-100 rounded-lg">
                <Icons.Ticket className="text-blue-500" size={16} />
            </div>
            <h2 className="font-bold text-lg text-stone-700">登機證</h2>
        </div>
        
        <BoardingPass 
          type="DEPARTURE"
          date="12/19 (四)"
          flightCode="IT 606"
          fromCode="TPE"
          fromCity="Taipei"
          toCode="PUS"
          toCity="Busan"
          departureTime="16:50"
          arrivalTime="20:00"
          terminal="T1"
        />

        <div className="mt-5">
            <BoardingPass 
              type="ARRIVAL"
              date="12/23 (一)"
              flightCode="IT 607"
              fromCode="PUS"
              fromCity="Busan"
              toCode="TPE"
              toCity="Taipei"
              departureTime="20:50"
              arrivalTime="22:30"
              terminal="I"
            />
        </div>
      </section>

      {/* Hotel Section */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-3 pl-2">
            <div className="p-1.5 bg-purple-100 rounded-lg">
                <Icons.Bed className="text-purple-500" size={16} />
            </div>
            <h2 className="font-bold text-lg text-stone-700">住宿飯店</h2>
        </div>
        <div className="bg-white rounded-[2rem] p-5 shadow-sm border border-stone-100 flex items-center gap-4">
             <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-purple-400">
                <Icons.Bed size={24} />
             </div>
             <div>
                <h3 className="font-bold text-stone-800 text-lg">Two H Hotel</h3>
                <p className="text-xs text-stone-400 mt-0.5">7-1 Jobang-ro 38beon-gil</p>
                <div className="flex gap-2 mt-2">
                    <span className="text-[10px] bg-stone-100 text-stone-500 px-2 py-0.5 rounded-full">釜山站</span>
                    <span className="text-[10px] bg-stone-100 text-stone-500 px-2 py-0.5 rounded-full">Check-in 15:00</span>
                </div>
             </div>
        </div>
      </section>

      {/* Packing List */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-3 pl-2">
            <div className="p-1.5 bg-green-100 rounded-lg">
                <Icons.ShoppingBag className="text-green-600" size={16} />
            </div>
            <h2 className="font-bold text-lg text-stone-700">行李準備</h2>
        </div>
        
        <div className="bg-white rounded-[2rem] p-5 shadow-sm border border-stone-100">
          {initialPackingList.map((group, idx) => (
            <div key={group.category} className={idx !== 0 ? "mt-5" : ""}>
              <h3 className="text-xs font-bold text-stone-400 mb-2 ml-1">{group.category}</h3>
              <div className="space-y-2">
                {group.items.map((item) => {
                  const isChecked = checkedItems[item] || false;
                  return (
                    <button 
                      key={item}
                      onClick={() => toggleItem(item)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                        isChecked ? 'bg-green-50/50' : 'bg-stone-50 hover:bg-stone-100'
                      }`}
                    >
                      <div className={`transition-colors ${isChecked ? 'text-green-500' : 'text-stone-300'}`}>
                        {isChecked ? <Icons.CheckCircle size={20} className="fill-green-100" /> : <Icons.Circle size={20} />}
                      </div>
                      <span className={`text-sm font-medium transition-colors ${isChecked ? 'text-stone-400 line-through decoration-stone-300' : 'text-stone-600'}`}>
                        {item}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="mt-4 pt-3 border-t border-stone-50 text-center">
             <span className="text-[10px] text-stone-300">清單進度自動儲存中...</span>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="mb-4">
          <div className="bg-red-50 p-5 rounded-[2rem] border border-red-100 flex items-center gap-4">
            <div className="bg-white w-12 h-12 flex items-center justify-center rounded-full shadow-sm text-red-500 flex-shrink-0">
              <Icons.Phone size={20} />
            </div>
            <div>
               <div className="font-bold text-red-800">緊急聯絡</div>
               <div className="text-xs text-red-600/80 mt-0.5">報警 112 / 救護 119</div>
               <div className="text-[10px] text-red-400 mt-1">外交部: +82-10-9080-2761</div>
            </div>
          </div>
      </section>

    </div>
  );
};