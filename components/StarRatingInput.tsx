import React, { useState } from 'react';
import { StarIcon } from './icons';

interface StarRatingInputProps {
    rating: number;
    onRatingChange: (rating: number) => void;
    maxRating?: number;
}

const StarRatingInput: React.FC<StarRatingInputProps> = ({ rating, onRatingChange, maxRating = 5 }) => {
    const [hoverRating, setHoverRating] = useState(0);

    return (
        <div className="flex items-center">
            {Array.from({ length: maxRating }, (_, i) => {
                const starValue = i + 1;
                return (
                    <button
                        type="button"
                        key={starValue}
                        className="p-1"
                        onClick={() => onRatingChange(starValue)}
                        onMouseEnter={() => setHoverRating(starValue)}
                        onMouseLeave={() => setHoverRating(0)}
                    >
                        <StarIcon
                            className={`w-7 h-7 transition-colors ${
                                starValue <= (hoverRating || rating)
                                    ? 'text-yellow-400'
                                    : 'text-gray-300'
                            }`}
                        />
                    </button>
                );
            })}
        </div>
    );
};

export default StarRatingInput;
