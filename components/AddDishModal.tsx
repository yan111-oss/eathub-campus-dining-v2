import React, { useState, useMemo } from 'react';
import type { Dish } from '../types';
import { CameraIcon, XMarkIcon } from './icons';

interface AddDishModalProps {
  allDishes: Dish[];
  onClose: () => void;
  onAddDishes: (dishIds: number[]) => void;
}

const AddDishModal: React.FC<AddDishModalProps> = ({ allDishes, onClose, onAddDishes }) => {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');

  const handleToggleDish = (id: number) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleAdd = () => {
    onAddDishes(Array.from(selectedIds));
    onClose();
  };

  const filteredDishes = useMemo(() => {
    if (!searchTerm) return allDishes;
    return allDishes.filter(dish => 
      dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dish.chineseName.includes(searchTerm)
    );
  }, [allDishes, searchTerm]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div 
        className="bg-white/80 backdrop-blur-[12px] border border-black/5 rounded-[24px] shadow-2xl w-full max-w-2xl h-[80vh] flex flex-col overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <header className="p-4 border-b border-black/5 flex justify-between items-center bg-gray-50/50 rounded-t-[24px]">
          <h2 className="text-xl font-bold text-gray-800">添加菜品</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </header>
        
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center cursor-pointer hover:bg-gray-50/50 transition-colors">
            <CameraIcon className="mx-auto h-10 w-10 text-gray-400" />
            <p className="mt-2 text-sm font-semibold text-gray-700">上传食物照片</p>
            <p className="text-xs text-gray-500 mt-1">智能识别菜品与营养（功能模拟）</p>
          </div>

          <div>
            <input 
                type="text"
                placeholder="或从菜单中搜索菜品..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 bg-white/70 backdrop-blur-[12px] border border-black/5 rounded-full focus:outline-none focus:ring-2 focus:ring-[#CFC7B4]"
            />
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
            {filteredDishes.map(dish => (
              <div 
                key={dish.id} 
                onClick={() => handleToggleDish(dish.id)}
                className={`flex items-center p-3 rounded-xl cursor-pointer transition-colors ${selectedIds.has(dish.id) ? 'bg-[#F0EBE3]' : 'hover:bg-gray-50/50'}`}
              >
                 <input
                    type="checkbox"
                    checked={selectedIds.has(dish.id)}
                    readOnly
                    className="h-5 w-5 rounded border-gray-300 text-[#CFC7B4] focus:ring-[#CFC7B4]"
                  />
                <img src={dish.imageUrl} alt={dish.name} className="w-10 h-10 rounded-md object-cover mx-4" />
                <div className="flex-grow">
                    <p className="font-semibold text-gray-800">{dish.chineseName}</p>
                    <p className="text-xs text-gray-500">{dish.calories} kcal</p>
                </div>
              </div>
            ))}
          </div>
        </main>
        
        <footer className="p-4 border-t border-black/5 bg-white/50 backdrop-blur-sm rounded-b-[24px]">
          <button
            onClick={handleAdd}
            disabled={selectedIds.size === 0}
            className="w-full bg-[#CFC7B4] hover:bg-[#bcae96] text-white font-bold py-3 px-4 rounded-full transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            添加 {selectedIds.size > 0 ? `${selectedIds.size} 项` : ''}
          </button>
        </footer>
      </div>
    </div>
  );
};

export default AddDishModal;