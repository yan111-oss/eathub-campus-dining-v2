import React, { useState } from 'react';
import type { Review } from '../types';
import StarRatingInput from './StarRatingInput';

interface ReviewFormProps {
    dishId: number;
    onSubmit: (dishId: number, newReview: Omit<Review, 'id' | 'createdAt'>) => void;
    onCancel: () => void;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ dishId, onSubmit, onCancel }) => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [author, setAuthor] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!author.trim()) {
            setError('请输入你的昵称');
            return;
        }
        if (rating === 0) {
            setError('请为菜品打分');
            return;
        }
        if (!comment.trim()) {
            setError('请输入你的评论');
            return;
        }
        
        onSubmit(dishId, { author, rating, comment });
        setRating(0);
        setComment('');
        setAuthor('');
        setError('');
        onCancel();
    };

    const inputStyle = "w-full px-4 py-2 bg-white/70 backdrop-blur-[12px] border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#CFC7B4] shadow-inner shadow-black/5";

    return (
        <div className="bg-white/70 backdrop-blur-[12px] p-4 rounded-[24px] border border-black/5 my-4">
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    placeholder="你的昵称"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className={inputStyle}
                />
                <div>
                    <p className="text-sm font-medium text-gray-700 mb-1">评分</p>
                    <StarRatingInput rating={rating} onRatingChange={setRating} />
                </div>
                <textarea
                    placeholder="分享你的美食体验..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={4}
                    className={inputStyle}
                />
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <div className="flex justify-end gap-2">
                    <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold hover:bg-gray-200">
                        取消
                    </button>
                    <button type="submit" className="px-4 py-2 bg-[#CFC7B4] text-white rounded-full text-sm font-semibold hover:bg-[#bcae96]">
                        提交评论
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ReviewForm;