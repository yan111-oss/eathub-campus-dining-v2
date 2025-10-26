import React from 'react';
import type { Restaurant } from '../types';
import { Rating } from './Rating';
import { getRestaurantStatus, RestaurantStatus } from '../utils/timeUtils';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: () => void;
}

const StatusBadge: React.FC<{ status: RestaurantStatus }> = ({ status }) => {
    if (status.state === 'soon_open') {
        return (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-[#F7EAD7] text-[#A67B54]">
                <span>{status.message}</span>
            </div>
        );
    }
    
    return (
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            status.state === 'open'
              ? 'bg-[#CFE8CF] text-[#3E6E4C]'
              : 'bg-[#F7D7D7] text-[#A65454]'
          }`}
        >
          {status.message}
        </span>
    );
};

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, onClick }) => {
  const status = getRestaurantStatus(restaurant);
  
  return (
    <div 
      className="bg-white/70 backdrop-blur-[12px] rounded-[24px] border border-black/5 shadow-lg shadow-black/5 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-black/10 hover:-translate-y-0.5 cursor-pointer"
      onClick={onClick}
    >
      <div className="relative">
        <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-48 object-cover" />
        <div className="absolute top-3 right-3">
             <StatusBadge status={status} />
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900">{restaurant.chineseName}</h3>
        <p className="text-md text-gray-500 -mt-1">{restaurant.name}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="text-sm bg-gray-100 text-gray-800 font-medium px-2.5 py-0.5 rounded-full">{restaurant.cuisine}</span>
          <Rating rating={restaurant.rating} />
        </div>
      </div>
    </div>
  );
};