import React, { useState, useEffect } from 'react';
import { ItineraryItem, Category } from '../types';
import { Icons } from './Icons';

interface EditItemModalProps {
  item: ItineraryItem;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedItem: ItineraryItem) => void;
}

export const EditItemModal: React.FC<EditItemModalProps> = ({ item, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState<ItineraryItem>(item);

  // Reset form when item changes
  useEffect(() => {
    setFormData(item);
  }, [item]);

  if (!isOpen) return null;

  const handleChange = (field: keyof ItineraryItem, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTagsChange = (value: string) => {
    const tags = value.split(',').map(tag => tag.trim()).filter(t => t !== '');
    setFormData(prev => ({
      ...prev,
      tags: tags
    }));
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-sm max-h-[85vh] rounded-[2rem] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-yellow-50 p-4 border-b border-yellow-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-stone-800 flex items-center gap-2">
            <Icons.ArrowRightLeft size={18} className="text-yellow-600" />
            編輯行程
          </h2>
          <button onClick={onClose} className="p-2 bg-white rounded-full text-stone-400 hover:text-stone-600 shadow-sm">
            <Icons.Plus size={20} className="rotate-45" />
          </button>
        </div>

        {/* Scrollable Form Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
          
          {/* Time & Category Row */}
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-xs font-bold text-stone-400 mb-1 block">時間</label>
              <div className="relative">
                <Icons.Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input 
                  type="text" 
                  value={formData.time}
                  onChange={(e) => handleChange('time', e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-stone-50 rounded-xl text-sm font-bold text-stone-700 outline-none focus:ring-2 focus:ring-yellow-200 transition-all"
                />
              </div>
            </div>
            <div className="flex-1">
               <label className="text-xs font-bold text-stone-400 mb-1 block">分類</label>
               <select 
                 value={formData.category}
                 onChange={(e) => handleChange('category', e.target.value as Category)}
                 className="w-full px-3 py-2.5 bg-stone-50 rounded-xl text-xs font-bold text-stone-600 outline-none focus:ring-2 focus:ring-yellow-200 appearance-none"
               >
                 {Object.values(Category).map(cat => (
                   <option key={cat} value={cat}>{cat}</option>
                 ))}
               </select>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="text-xs font-bold text-stone-400 mb-1 block">名稱 / 標題</label>
            <input 
              type="text" 
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              className="w-full px-4 py-3 bg-stone-50 rounded-xl text-base font-bold text-stone-800 outline-none focus:ring-2 focus:ring-yellow-200"
            />
          </div>

          {/* Location */}
          <div>
            <label className="text-xs font-bold text-stone-400 mb-1 block">地點</label>
            <div className="relative">
                <Icons.MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input 
                type="text" 
                value={formData.location}
                onChange={(e) => handleChange('location', e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-stone-50 rounded-xl text-sm text-stone-600 outline-none focus:ring-2 focus:ring-yellow-200"
                />
            </div>
          </div>

           {/* Description */}
           <div>
            <label className="text-xs font-bold text-stone-400 mb-1 block">詳細描述 / 攻略</label>
            <textarea 
              rows={3}
              value={formData.description || ''}
              onChange={(e) => handleChange('description', e.target.value)}
              className="w-full px-4 py-3 bg-stone-50 rounded-xl text-sm text-stone-600 outline-none focus:ring-2 focus:ring-yellow-200 resize-none"
            />
          </div>

          {/* Notes (Small yellow box info) */}
          <div>
            <label className="text-xs font-bold text-stone-400 mb-1 block">小提醒 (顯示在黃框)</label>
            <input 
              type="text" 
              value={formData.notes || ''}
              onChange={(e) => handleChange('notes', e.target.value)}
              className="w-full px-4 py-2.5 bg-yellow-50/50 border border-yellow-100 rounded-xl text-xs text-stone-600 outline-none focus:bg-yellow-50"
            />
          </div>

           {/* Booking Code */}
           <div>
            <label className="text-xs font-bold text-stone-400 mb-1 block">預約代號</label>
            <input 
              type="text" 
              value={formData.bookingCode || ''}
              onChange={(e) => handleChange('bookingCode', e.target.value)}
              placeholder="無"
              className="w-full px-4 py-2.5 bg-stone-50 rounded-xl text-xs text-stone-600 outline-none focus:ring-2 focus:ring-yellow-200"
            />
          </div>

           {/* Tags */}
           <div>
            <label className="text-xs font-bold text-stone-400 mb-1 block">標籤 (用逗號分隔)</label>
            <input 
              type="text" 
              value={formData.tags?.join(', ') || ''}
              onChange={(e) => handleTagsChange(e.target.value)}
              placeholder="必吃, 網美店..."
              className="w-full px-4 py-2.5 bg-stone-50 rounded-xl text-xs text-stone-600 outline-none focus:ring-2 focus:ring-yellow-200"
            />
          </div>

          {/* Toggles */}
          <div className="flex gap-4">
            <button 
              onClick={() => handleChange('isMustEat', !formData.isMustEat)}
              className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${formData.isMustEat ? 'bg-red-50 border-red-200 text-red-500 ring-2 ring-red-100' : 'bg-white border-stone-200 text-stone-400'}`}
            >
              必吃美食
            </button>
            <button 
              onClick={() => handleChange('isMustBuy', !formData.isMustBuy)}
              className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${formData.isMustBuy ? 'bg-blue-50 border-blue-200 text-blue-500 ring-2 ring-blue-100' : 'bg-white border-stone-200 text-stone-400'}`}
            >
              必買清單
            </button>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-stone-100 bg-stone-50 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-3 rounded-xl font-bold text-stone-500 bg-white border border-stone-200 shadow-sm active:bg-stone-100"
          >
            取消
          </button>
          <button 
            onClick={() => onSave(formData)}
            className="flex-1 py-3 rounded-xl font-bold text-stone-800 bg-yellow-400 shadow-sm shadow-yellow-200 active:scale-[0.98] transition-transform"
          >
            儲存修改
          </button>
        </div>

      </div>
    </div>
  );
};