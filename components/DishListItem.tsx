import React from 'react';
import type { Dish } from '../types';
import { HeartIcon } from './icons';

interface DishListItemProps {
  dish: Dish;
  isFavorite: boolean;
  onToggleFavorite: (dishId: number) => void;
  onClick: () => void;
}

const DishListItem: React.FC<DishListItemProps> = ({ dish, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <div
      className="flex items-center gap-4 bg-white/70 backdrop-blur-[12px] rounded-[24px] border border-black/5 shadow-lg shadow-black/5 p-4 transition-all duration-300 hover:shadow-xl hover:shadow-black/10 hover:-translate-y-0.5"
    >
      <img src={dish.imageUrl} alt={dish.name} className="w-20 h-20 rounded-2xl object-cover flex-shrink-0 cursor-pointer" onClick={onClick} />
      <div className="flex-grow cursor-pointer" onClick={onClick}>
        <h3 className="font-bold text-gray-800">{dish.chineseName}</h3>
        <p className="text-sm text-gray-500 -mt-0.5">{dish.name}</p>
        <div className="flex gap-4 text-xs text-gray-600 mt-2">
            <span>🔥 {dish.calories} kcal</span>
            <span>💪 {dish.protein}g</span>
        </div>
      </div>
      <div className="flex flex-col items-end justify-between self-stretch">
         <span className="text-lg font-bold text-[#CFC7B4]">¥{dish.price.toFixed(2)}</span>
         <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(dish.id)
          }}
          className="bg-white/70 backdrop-blur-sm p-2 rounded-full text-gray-700 hover:text-red-500 transition-colors"
          aria-label="Toggle Favorite"
        >
          <HeartIcon className={`w-6 h-6 ${isFavorite ? 'text-red-500' : 'text-gray-400'}`} />
        </button>
      </div>
    </div>
  );
};

export default DishListItem;