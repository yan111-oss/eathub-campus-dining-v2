
import React from 'react';
import { StarIcon } from './icons';

interface RatingProps {
  rating: number;
  maxRating?: number;
}

export const Rating: React.FC<RatingProps> = ({ rating, maxRating = 5 }) => {
  return (
    <div className="flex items-center">
      {Array.from({ length: maxRating }, (_, i) => (
        <StarIcon
          key={i}
          className={`w-4 h-4 ${
            i < Math.round(rating) ? 'text-yellow-400' : 'text-gray-300'
          }`}
        />
      ))}
      <span className="text-xs text-gray-600 ml-1.5 font-medium">{rating.toFixed(1)}</span>
    </div>
  );
};
