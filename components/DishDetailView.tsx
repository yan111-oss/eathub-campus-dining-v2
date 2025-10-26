import React, { useState } from 'react';
import type { Dish, Review } from '../types';
import { BackIcon, ChatBubbleIcon } from './icons';
import { Rating } from './Rating';
import ReviewForm from './ReviewForm';
import TasteTag from './TasteTag';

interface DishDetailViewProps {
  dish: Dish;
  onBack: () => void;
  onAddReview: (dishId: number, newReview: Omit<Review, 'id' | 'createdAt'>) => void;
}

const DishDetailView: React.FC<DishDetailViewProps> = ({ dish, onBack, onAddReview }) => {
  const [showReviewForm, setShowReviewForm] = useState(false);

  return (
    <div className="bg-white/70 backdrop-blur-[12px] rounded-[24px] border border-black/5 shadow-lg shadow-black/5 overflow-hidden">
      <div className="relative">
        <img src={dish.imageUrl} alt={dish.name} className="w-full h-64 object-cover" />
        <button
          onClick={onBack}
          className="absolute top-4 left-4 bg-white/70 backdrop-blur-sm p-2 rounded-full text-gray-800 hover:bg-white transition-colors"
          aria-label="Back"
        >
          <BackIcon className="w-6 h-6" />
        </button>
      </div>
      <div className="p-6 md:p-8">
        <div className="flex flex-wrap gap-2 mb-2">
            {dish.taste_tags.map(tag => <TasteTag key={tag} tag={tag} />)}
        </div>
        <h2 className="text-3xl font-bold text-gray-900">{dish.chineseName}</h2>
        <p className="text-lg text-gray-500 -mt-1 mb-4">{dish.name}</p>
        
        <div className="flex items-center gap-4 mb-4">
          <Rating rating={dish.rating} />
          <span className="text-sm text-gray-600">{dish.reviews.length} 条评论</span>
        </div>

        <p className="text-gray-700 mb-6">{dish.description}</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center my-6 text-sm text-gray-700">
            <div className="bg-orange-50/70 rounded-xl p-3">
                <span className="text-2xl font-bold text-orange-600">{dish.calories}</span>
                <p className="text-xs">卡路里</p>
            </div>
            <div className="bg-green-50/70 rounded-xl p-3">
                <span className="text-2xl font-bold text-green-600">{dish.protein}g</span>
                <p className="text-xs">蛋白质</p>
            </div>
            <div className="bg-blue-50/70 rounded-xl p-3">
                <span className="text-2xl font-bold text-blue-600">{dish.carbs}g</span>
                <p className="text-xs">碳水</p>
            </div>
            <div className="bg-yellow-50/70 rounded-xl p-3">
                <span className="text-2xl font-bold text-yellow-600">{dish.fat}g</span>
                <p className="text-xs">脂肪</p>
            </div>
        </div>
        <div className="text-right">
            <span className="text-3xl font-bold text-[#CFC7B4]">¥{dish.price.toFixed(2)}</span>
        </div>
      </div>
      
      {/* Reviews Section */}
      <div className="bg-gray-50/50 p-6 md:p-8">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">用户点评</h3>
            <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="bg-[#CFC7B4] text-white font-semibold px-4 py-2 rounded-full text-sm hover:bg-[#bcae96] transition-colors"
            >
                {showReviewForm ? '取消点评' : '添加点评'}
            </button>
        </div>

        {showReviewForm && <ReviewForm dishId={dish.id} onSubmit={onAddReview} onCancel={() => setShowReviewForm(false)} />}
        
        <div className="space-y-6 mt-6">
            {dish.reviews.length > 0 ? (
                [...dish.reviews].reverse().map(review => (
                    <div key={review.id} className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center font-bold text-gray-600">
                           {review.author.charAt(0)}
                        </div>
                        <div>
                           <div className="flex items-center gap-2">
                             <p className="font-semibold text-gray-800">{review.author}</p>
                             <span className="text-xs text-gray-400">{new Date(review.createdAt).toLocaleDateString()}</span>
                           </div>
                           <Rating rating={review.rating} />
                           <p className="text-gray-700 mt-1">{review.comment}</p>
                        </div>
                    </div>
                ))
            ) : (
                <div className="text-center py-10 text-gray-500">
                    <ChatBubbleIcon className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                    <p>暂无评论，快来抢沙发吧！</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default DishDetailView;