import React from 'react';
import type { Dish } from '../types';

interface RecommendationCardProps {
  mealType: string;
  dish: Dish | undefined;
  reason: string;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ mealType, dish, reason }) => {
    if (!dish) {
        return (
            <div className="bg-white/80 p-4 rounded-3xl shadow-sm">
                <h4 className="font-bold text-lg text-gray-800">{mealType}</h4>
                <p className="text-sm text-gray-500 mt-2">未能找到合适的菜品推荐。</p>
            </div>
        )
    }

  return (
    <div className="bg-white/80 backdrop-blur-sm p-4 rounded-3xl shadow-[0_4px_16px_rgba(149,157,165,0.08)]">
      <h4 className="font-bold text-lg text-gray-800">{mealType}</h4>
      <div className="flex gap-4 mt-3">
        <img src={dish.imageUrl} alt={dish.name} className="w-20 h-20 object-cover rounded-2xl" />
        <div className="flex-1">
          <p className="font-semibold text-blue-600">{dish.chineseName}</p>
          <div className="flex gap-3 text-xs text-gray-500 mt-1">
            <span>🔥 {dish.calories} kcal</span>
            <span>💪 {dish.protein}g</span>
          </div>
          <p className="text-sm text-gray-600 mt-2 leading-tight">
            <span className="font-semibold text-gray-700">推荐理由: </span>{reason}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RecommendationCard;
