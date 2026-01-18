
import React from 'react';
import { BoxItem } from '../types';

interface InputRowProps {
  item: BoxItem;
  onUpdate: (id: string, field: keyof BoxItem, value: string | number) => void;
  onRemove: (id: string) => void;
}

const InputRow: React.FC<InputRowProps> = ({ item, onUpdate, onRemove }) => {
  const itemVolume = (item.length * item.width * item.height * item.quantity).toFixed(3);

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap md:flex-nowrap gap-4 items-end animate-in fade-in duration-300">
      <div className="grid grid-cols-4 gap-2 flex-grow">
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">长 (米)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={item.length || ''}
            onChange={(e) => onUpdate(item.id, 'length', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">宽 (米)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={item.width || ''}
            onChange={(e) => onUpdate(item.id, 'width', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">高 (米)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={item.height || ''}
            onChange={(e) => onUpdate(item.id, 'height', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">数量 (件)</label>
          <input
            type="number"
            min="1"
            step="1"
            placeholder="1"
            value={item.quantity || ''}
            onChange={(e) => onUpdate(item.id, 'quantity', parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 min-w-[140px] justify-end">
        <div className="text-right">
          <div className="text-xs font-semibold text-slate-400">小计体积</div>
          <div className="text-sm font-bold text-slate-700">{itemVolume} 立方米</div>
        </div>
        <button
          onClick={() => onRemove(item.id)}
          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          title="删除"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default InputRow;
