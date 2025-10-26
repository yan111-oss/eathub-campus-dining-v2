import React from 'react';
import type { Dish } from '../types';
import { Rating } from './Rating';
import { HeartIcon, ChatBubbleIcon } from './icons';
import TasteTag from './TasteTag';

interface DishCardProps {
  dish: Dish;
  isFavorite: boolean;
  onToggleFavorite: (dishId: number) => void;
  onClick: () => void;
}

export const DishCard: React.FC<DishCardProps> = ({ dish, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <div className="bg-white/70 backdrop-blur-[12px] rounded-[24px] border border-black/5 shadow-lg shadow-black/5 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-black/10 hover:-translate-y-0.5 flex flex-col">
      <div className="relative" onClick={onClick}>
        <img src={dish.imageUrl} alt={dish.name} className="w-full h-40 object-cover cursor-pointer" />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(dish.id)
          }}
          className="absolute top-3 right-3 bg-white/70 backdrop-blur-sm p-2 rounded-full text-gray-700 hover:text-red-500 transition-colors"
          aria-label="Toggle Favorite"
        >
          <HeartIcon className={`w-6 h-6 ${isFavorite ? 'text-red-500' : 'text-gray-400'}`} />
        </button>
      </div>
      <div className="p-4 flex-grow flex flex-col" onClick={onClick}>
        <h3 className="text-lg font-bold text-gray-800 cursor-pointer">{dish.chineseName}</h3>
        <p className="text-sm text-gray-500 -mt-0.5 mb-2">{dish.name}</p>
        
        <div className="flex flex-wrap items-center gap-2 mb-2">
            {dish.taste_tags.slice(0, 3).map(tag => <TasteTag key={tag} tag={tag} />)}
        </div>

        <div className="flex items-center gap-3">
          <Rating rating={dish.rating} />
          <div className="flex items-center text-xs text-gray-500">
            <ChatBubbleIcon className="w-4 h-4 mr-1"/>
            <span>{dish.reviews.length}</span>
          </div>
        </div>


        <div className="grid grid-cols-4 gap-2 text-center my-3 text-xs">
            <div className="bg-orange-50/70 rounded-lg p-1">
                <span className="font-bold text-orange-600">{dish.calories}</span>
                <p className="text-gray-500">热量</p>
            </div>
            <div className="bg-green-50/70 rounded-lg p-1">
                <span className="font-bold text-green-600">{dish.protein}g</span>
                <p className="text-gray-500">蛋白</p>
            </div>
            <div className="bg-blue-50/70 rounded-lg p-1">
                <span className="font-bold text-blue-600">{dish.carbs}g</span>
                <p className="text-gray-500">碳水</p>
            </div>
            <div className="bg-yellow-50/70 rounded-lg p-1">
                <span className="font-bold text-yellow-600">{dish.fat}g</span>
                <p className="text-gray-500">脂肪</p>
            </div>
        </div>

        <p className="text-gray-600 text-sm flex-grow">{dish.description}</p>

        <div className="mt-4 text-right">
            <span className="text-xl font-bold text-[#CFC7B4]">¥{dish.price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};