
import React, { useState, useMemo, useCallback } from 'react';
import { BoxItem, VolumeSummary } from './types';
import InputRow from './components/InputRow';

const App: React.FC = () => {
  const [items, setItems] = useState<BoxItem[]>([
    { id: '1', length: 0, width: 0, height: 0, quantity: 1, label: '' }
  ]);

  const addItem = () => {
    const newItem: BoxItem = {
      id: Math.random().toString(36).substr(2, 9),
      length: 0,
      width: 0,
      height: 0,
      quantity: 1,
      label: ''
    };
    setItems(prev => [...prev, newItem]);
  };

  const updateItem = useCallback((id: string, field: keyof BoxItem, value: string | number) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    }));
  }, []);

  const removeItem = (id: string) => {
    if (items.length === 1) {
      setItems([{ id: '1', length: 0, width: 0, height: 0, quantity: 1, label: '' }]);
      return;
    }
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const summary = useMemo<VolumeSummary>(() => {
    return items.reduce((acc, item) => {
      const vol = (item.length || 0) * (item.width || 0) * (item.height || 0) * (item.quantity || 0);
      acc.totalVolume += vol;
      acc.totalQuantity += (item.quantity || 0);
      acc.itemCount += 1;
      return acc;
    }, { totalVolume: 0, totalQuantity: 0, itemCount: 0 });
  }, [items]);

  const resetAll = () => {
    if (confirm('确定要清空所有数据吗？')) {
      setItems([{ id: '1', length: 0, width: 0, height: 0, quantity: 1, label: '' }]);
    }
  };

  return (
    <div className="min-h-screen pb-24 md:pb-0">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-slate-800">智能体积计算器</h1>
          </div>
          <div className="flex gap-2">
             <button 
              onClick={resetAll}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200"
            >
              清空
            </button>
            <button 
              onClick={addItem}
              className="px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-all shadow-md flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              添加行
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="space-y-4">
          {items.map((item) => (
            <InputRow 
              key={item.id} 
              item={item} 
              onUpdate={updateItem} 
              onRemove={removeItem} 
            />
          ))}
        </div>

        {/* Add floating action button for mobile */}
        <div className="mt-8 md:hidden flex justify-center">
            <button 
              onClick={addItem}
              className="bg-blue-600 text-white p-4 rounded-full shadow-lg active:scale-95 transition-transform"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
        </div>
      </main>

      {/* Footer / Summary Bar */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20">
        <div className="max-w-5xl mx-auto px-4 py-6 flex flex-wrap justify-between items-center gap-4">
          <div className="flex gap-8">
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">总项数</div>
              <div className="text-xl font-bold text-slate-900">{summary.itemCount} <span className="text-sm font-normal text-slate-500">组</span></div>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">总数量</div>
              <div className="text-xl font-bold text-slate-900">{summary.totalQuantity} <span className="text-sm font-normal text-slate-500">件</span></div>
            </div>
          </div>
          
          <div className="bg-blue-50 px-6 py-3 rounded-2xl border border-blue-100 flex items-center gap-4">
            <div>
              <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">合计总体积</div>
              <div className="text-3xl font-black text-blue-700">
                {summary.totalVolume.toFixed(3)} <span className="text-lg font-bold">m³</span>
              </div>
            </div>
            <div className="h-10 w-[1px] bg-blue-200 mx-2 hidden sm:block"></div>
            <div className="hidden sm:block">
              <div className="text-xs font-medium text-blue-400 italic">单位默认：米 (m)</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
