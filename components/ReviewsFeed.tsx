import React, { useMemo } from 'react';
import type { Dish } from '../types';
import { Rating } from './Rating';

interface ReviewsFeedProps {
    allDishes: Dish[];
}

const ReviewsFeed: React.FC<ReviewsFeedProps> = ({ allDishes }) => {
    const allReviews = useMemo(() => {
        return allDishes
            .flatMap(dish => 
                dish.reviews.map(review => ({ ...review, dish }))
            )
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }, [allDishes]);

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-800">最新点评</h2>
                <p className="text-gray-500">看看大家都在吃什么，评价什么</p>
            </div>
            
            <div className="space-y-6">
                {allReviews.length > 0 ? (
                    allReviews.map(review => (
                        <div key={review.id} className="bg-white p-5 rounded-2xl shadow-md flex gap-4">
                            <img src={review.dish.imageUrl} alt={review.dish.name} className="w-24 h-24 rounded-lg object-cover flex-shrink-0" />
                            <div className="flex-grow">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600">
                                        {review.author.charAt(0)}
                                    </div>
                                    <p className="font-semibold text-gray-800">{review.author}</p>
                                </div>
                                <div className="my-2">
                                    <Rating rating={review.rating} />
                                    <p className="text-gray-700 mt-1">{review.comment}</p>
                                </div>
                                <div className="bg-gray-50 p-2 rounded-lg text-sm">
                                    <p className="font-semibold text-gray-700">评价菜品: <span className="text-blue-600">{review.dish.chineseName}</span></p>
                                    <p className="text-xs text-gray-500">{new Date(review.createdAt).toLocaleString()}</p>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-16 text-gray-500">
                        <p className="text-xl">还没有任何点评</p>
                        <p>去为你喜欢的菜品打分吧！</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReviewsFeed;
