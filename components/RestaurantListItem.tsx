import React from 'react';
import type { Restaurant } from '../types';
import { Rating } from './Rating';
import { getRestaurantStatus, RestaurantStatus } from '../utils/timeUtils';

interface RestaurantListItemProps {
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

const RestaurantListItem: React.FC<RestaurantListItemProps> = ({ restaurant, onClick }) => {
  const status = getRestaurantStatus(restaurant);

  return (
    <div
      className="flex items-center gap-4 bg-white/70 backdrop-blur-[12px] rounded-[24px] border border-black/5 shadow-lg shadow-black/5 p-4 transition-all duration-300 hover:shadow-xl hover:shadow-black/10 hover:-translate-y-0.5 cursor-pointer"
      onClick={onClick}
    >
      <img src={restaurant.imageUrl} alt={restaurant.name} className="w-24 h-24 rounded-2xl object-cover flex-shrink-0" />
      <div className="flex-grow">
        <div className="flex justify-between items-start">
            <div>
                <h3 className="text-lg font-bold text-gray-900">{restaurant.chineseName}</h3>
                <p className="text-sm text-gray-500 -mt-1">{restaurant.name}</p>
            </div>
            <StatusBadge status={status} />
        </div>
        <div className="flex justify-between items-center mt-3">
          <span className="text-xs bg-gray-100 text-gray-800 font-medium px-2.5 py-0.5 rounded-full">{restaurant.cuisine}</span>
          <Rating rating={restaurant.rating} />
        </div>
      </div>
    </div>
  );
};

export default RestaurantListItem;