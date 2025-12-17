import React, { useState, useEffect } from 'react';
import { Icons } from './Icons';

type Payer = 'Rabbit' | 'Linda';
type SplitType = 'SHARED' | 'FOR_RABBIT' | 'FOR_LINDA';

interface ExpenseItem {
  id: number;
  note: string;
  amount: number;
  payer: Payer;
  splitType: SplitType;
}

export const BudgetView: React.FC = () => {
  const [krw, setKrw] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [payer, setPayer] = useState<Payer>('Rabbit');
  const [splitType, setSplitType] = useState<SplitType>('SHARED');
  const RATE = 0.02133; 

  // Expense List State
  const [expenses, setExpenses] = useState<ExpenseItem[]>(() => {
    const saved = localStorage.getItem('busan_expenses_v2');
    return saved ? JSON.parse(saved) : [
      { id: 1, note: '公費 (各出5萬)', amount: 100000, payer: 'Rabbit', splitType: 'SHARED' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('busan_expenses_v2', JSON.stringify(expenses));
  }, [expenses]);

  const calculateTwd = (val: number) => Math.round(val * RATE);

  const handleAddExpense = () => {
    if (!krw) return;
    const amount = parseFloat(krw);
    if (isNaN(amount) || amount <= 0) return;

    const newExpense: ExpenseItem = {
      id: Date.now(),
      note: note.trim() || '一般消費',
      amount: amount,
      payer: payer,
      splitType: splitType
    };

    setExpenses(prev => [newExpense, ...prev]);
    setKrw('');
    setNote('');
  };

  const handleDeleteExpense = (id: number) => {
    setExpenses(prev => prev.filter(item => item.id !== id));
  };

  // --- Split Calculation Logic ---
  // If SplitType is SHARED: Payer paid full amount. The other person owes Payer (Amount / 2).
  // If SplitType is FOR_OTHER: Payer paid full amount. The other person owes Payer (Amount).
  // If SplitType is FOR_SELF: Payer paid full amount. No debt created.
  
  let lindaOwesRabbit = 0;
  let rabbitOwesLinda = 0;

  expenses.forEach(item => {
    if (item.payer === 'Rabbit') {
        if (item.splitType === 'SHARED') lindaOwesRabbit += (item.amount / 2);
        if (item.splitType === 'FOR_LINDA') lindaOwesRabbit += item.amount;
    } else { // Payer is Linda
        if (item.splitType === 'SHARED') rabbitOwesLinda += (item.amount / 2);
        if (item.splitType === 'FOR_RABBIT') rabbitOwesLinda += item.amount;
    }
  });

  // Net Debt
  const netAmount = lindaOwesRabbit - rabbitOwesLinda; 
  // If netAmount > 0: Linda pays Rabbit. 
  // If netAmount < 0: Rabbit pays Linda.

  const totalKrw = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="pb-24 pt-6 px-4 font-sans min-h-screen relative">
      <div className="flex justify-between items-center mb-6 pl-2">
        <h1 className="text-3xl font-bold text-stone-800 tracking-tight">共同記帳 💰</h1>
      </div>

      {/* Settlement Dashboard */}
      <div className="bg-stone-800 rounded-3xl p-6 text-white shadow-lg mb-6 relative overflow-hidden">
        <div className="absolute right-[-20px] top-[-20px] w-32 h-32 bg-stone-700/50 rounded-full blur-2xl"></div>
        
        <div className="flex justify-between items-start relative z-10">
            <div>
                <div className="text-stone-400 text-xs font-bold uppercase tracking-wider mb-1">總支出 (KRW)</div>
                <div className="text-3xl font-bold">₩{totalKrw.toLocaleString()}</div>
                <div className="text-stone-400 text-xs mt-1">≈ NT$ {calculateTwd(totalKrw).toLocaleString()}</div>
            </div>
            
            <div className="text-right">
                <div className="text-stone-400 text-xs font-bold uppercase tracking-wider mb-1">目前結算</div>
                {Math.abs(netAmount) < 1 ? (
                    <div className="text-xl font-bold text-green-400 flex items-center gap-2 justify-end">
                        <Icons.CheckCircle size={20} /> 兩清
                    </div>
                ) : (
                    <div>
                        <div className="flex items-center justify-end gap-2 text-xl font-bold text-yellow-400">
                             {netAmount > 0 ? 'Linda' : '兔子'} 
                             <Icons.ArrowRight size={16} /> 
                             {netAmount > 0 ? '兔子' : 'Linda'}
                        </div>
                        <div className="text-white font-mono text-lg mt-0.5">
                            ₩{Math.abs(netAmount).toLocaleString()}
                        </div>
                    </div>
                )}
            </div>
        </div>
      </div>

      {/* Input Form */}
      <div className="bg-white rounded-[2rem] p-6 shadow-lg shadow-stone-200/50 border border-stone-100 mb-6">
        
        {/* Amount Input */}
        <div className="relative mb-5">
            <input 
              type="number" 
              inputMode="decimal"
              value={krw}
              onChange={(e) => setKrw(e.target.value)}
              placeholder="0"
              className="w-full text-4xl font-bold p-4 bg-stone-50 rounded-2xl border-2 border-transparent focus:border-yellow-200 focus:bg-white outline-none text-stone-800 placeholder:text-stone-200 transition-all text-right"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 font-bold text-lg">₩</span>
            <div className="absolute right-4 bottom-2 text-[10px] text-stone-400">
               ≈ NT$ {krw ? calculateTwd(parseFloat(krw)).toLocaleString() : '0'}
            </div>
        </div>

        {/* Payer Selection */}
        <div className="mb-4">
            <label className="text-[10px] text-stone-400 font-bold ml-1 uppercase mb-2 block">誰先付錢?</label>
            <div className="flex gap-2">
                <button 
                   onClick={() => setPayer('Rabbit')}
                   className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${payer === 'Rabbit' ? 'bg-pink-100 text-pink-600 ring-2 ring-pink-200' : 'bg-stone-50 text-stone-400'}`}
                >
                    <div className={`w-2 h-2 rounded-full ${payer === 'Rabbit' ? 'bg-pink-500' : 'bg-stone-300'}`}></div>
                    兔子
                </button>
                <button 
                   onClick={() => setPayer('Linda')}
                   className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${payer === 'Linda' ? 'bg-blue-100 text-blue-600 ring-2 ring-blue-200' : 'bg-stone-50 text-stone-400'}`}
                >
                    <div className={`w-2 h-2 rounded-full ${payer === 'Linda' ? 'bg-blue-500' : 'bg-stone-300'}`}></div>
                    Linda
                </button>
            </div>
        </div>

        {/* Split Type Selection */}
        <div className="mb-5">
            <label className="text-[10px] text-stone-400 font-bold ml-1 uppercase mb-2 block">分帳方式?</label>
            <div className="flex gap-2">
                <button 
                   onClick={() => setSplitType('SHARED')}
                   className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${splitType === 'SHARED' ? 'bg-yellow-100 text-yellow-700' : 'bg-stone-50 text-stone-400'}`}
                >
                    <Icons.Users size={14} className="mx-auto mb-1" />
                    共同 (50%)
                </button>
                <button 
                   onClick={() => setSplitType(payer === 'Rabbit' ? 'FOR_LINDA' : 'FOR_RABBIT')}
                   className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${splitType === 'FOR_RABBIT' || splitType === 'FOR_LINDA' ? 'bg-purple-100 text-purple-700' : 'bg-stone-50 text-stone-400'}`}
                >
                    <Icons.ArrowRightLeft size={14} className="mx-auto mb-1" />
                    幫對方付
                </button>
                <button 
                   onClick={() => setSplitType(payer === 'Rabbit' ? 'FOR_RABBIT' : 'FOR_LINDA')}
                   className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${splitType === 'FOR_RABBIT' && payer === 'Rabbit' || splitType === 'FOR_LINDA' && payer === 'Linda' ? 'bg-stone-200 text-stone-600' : 'bg-stone-50 text-stone-400'}`}
                >
                    <Icons.User size={14} className="mx-auto mb-1" />
                    自己花
                </button>
            </div>
        </div>

        {/* Note & Add */}
        <div className="flex gap-2">
            <input 
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="備註..."
                className="flex-1 h-12 bg-stone-50 rounded-xl px-4 text-sm outline-none focus:ring-2 focus:ring-stone-200"
            />
            <button 
                onClick={handleAddExpense}
                disabled={!krw}
                className="h-12 w-14 bg-stone-800 text-white rounded-xl flex items-center justify-center hover:bg-black active:scale-95 transition-all disabled:opacity-50"
            >
                <Icons.Plus size={24} />
            </button>
        </div>
      </div>

      {/* List Header */}
      <div className="flex items-center gap-2 mb-3 pl-2">
        <div className="p-1.5 bg-stone-100 rounded-lg">
            <Icons.CreditCard className="text-stone-600" size={16} />
        </div>
        <h2 className="font-bold text-lg text-stone-700">消費明細</h2>
      </div>

      {/* List */}
      <div className="space-y-3">
        {expenses.length === 0 ? (
            <div className="text-center py-10 opacity-50">
                <Icons.Wallet size={32} className="mx-auto mb-2 text-stone-300" />
                <p className="text-xs text-stone-400">還沒有紀錄</p>
            </div>
        ) : (
            expenses.map((item) => (
                <div key={item.id} className="bg-white p-3 rounded-2xl shadow-sm border border-stone-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className={`w-2 h-10 rounded-full ${item.payer === 'Rabbit' ? 'bg-pink-400' : 'bg-blue-400'}`}></div>
                        <div>
                            <div className="font-bold text-stone-700">{item.note}</div>
                            <div className="flex gap-2 text-[10px] mt-0.5">
                                <span className={`px-1.5 py-0.5 rounded font-bold ${item.payer === 'Rabbit' ? 'bg-pink-50 text-pink-500' : 'bg-blue-50 text-blue-500'}`}>
                                    {item.payer === 'Rabbit' ? '兔子' : 'Linda'}付
                                </span>
                                <span className="bg-stone-100 text-stone-400 px-1.5 py-0.5 rounded">
                                    {item.splitType === 'SHARED' ? '共同分擔' : 
                                     (item.splitType === 'FOR_RABBIT' || item.splitType === 'FOR_LINDA') ? '幫付' : '個人'}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                         <div className="font-bold text-stone-800">₩{item.amount.toLocaleString()}</div>
                         <button onClick={() => handleDeleteExpense(item.id)} className="text-xs text-red-300 mt-1 p-1">刪除</button>
                    </div>
                </div>
            ))
        )}
      </div>
    </div>
  );
};