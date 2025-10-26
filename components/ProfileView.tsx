import React, { useState, useMemo, useEffect } from 'react';
import type { UserProfile, Dish } from '../types';
import { allTasteTags } from '../data/mockData';
import { calculateBMR, calculateTDEE } from '../utils/nutritionCalculations';
import { getMealPlanRecommendation } from '../services/geminiService';
import RecommendationCard from './RecommendationCard';
import { useDebounce } from '../hooks/useDebounce';
import { PencilIcon } from './icons';

interface ProfileViewProps {
  userProfile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
  allDishes: Dish[];
}

const ProfileView: React.FC<ProfileViewProps> = ({ userProfile, onUpdateProfile, allDishes }) => {
    // Local state for smooth, uncontrolled-like input experience
    const [formData, setFormData] = useState<UserProfile>(userProfile);
    // Debounce the form data before updating the global state
    const debouncedFormData = useDebounce(formData, 300);
    
    const [recommendation, setRecommendation] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);

    // Effect to call the parent update function only when debounced data changes
    useEffect(() => {
        onUpdateProfile(debouncedFormData);
    }, [debouncedFormData, onUpdateProfile]);

    // Effect to sync from parent if the prop changes (e.g., initial load)
    useEffect(() => {
        setFormData(userProfile);
    }, [userProfile]);


    const { bmr, tdee } = useMemo(() => {
        // Calculations are based on the saved (debounced) profile
        return {
            bmr: calculateBMR(userProfile),
            tdee: calculateTDEE(userProfile),
        };
    }, [userProfile]);
    
    const goalTDEE = useMemo(() => {
        // Show goal TDEE based on live form data for instant feedback
        const currentTdee = calculateTDEE(formData);
        switch(formData.goal) {
            case 'fat_loss': return currentTdee * 0.85;
            case 'muscle_gain': return currentTdee * 1.15;
            default: return currentTdee;
        }
    }, [formData]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'age' || name === 'height' || name === 'weight' ? Number(value) : value,
        }));
    };

    const handleTasteToggle = (tag: string) => {
        setFormData(prev => {
            const newTastes = new Set(prev.tastePreferences);
            if (newTastes.has(tag)) {
                newTastes.delete(tag);
            } else {
                newTastes.add(tag);
            }
            return { ...prev, tastePreferences: Array.from(newTastes) };
        });
    };
    
    const handleGenerateRecommendation = async () => {
        setIsLoading(true);
        const result = await getMealPlanRecommendation(userProfile, allDishes);
        setRecommendation(result);
        setIsLoading(false);
    };
    
    const findDish = (id: number) => allDishes.find(d => d.id === id);

    const FormField: React.FC<{label: string, children: React.ReactNode}> = ({label, children}) => (
        <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">{label}</label>
            {children}
        </div>
    );
    
    const inputStyles = "w-full transition-all rounded-2xl border border-[#E0DDD7] bg-white/70 backdrop-blur-sm shadow-inner px-4 py-2 focus:ring-2 focus:ring-[#CFC7B4]/40 focus:shadow-[0_0_8px_rgba(207,199,180,0.6)] focus:outline-none";

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Section */}
            <div className="lg:col-span-1 space-y-6">
                 <div className="bg-white/70 backdrop-blur-[12px] p-6 rounded-[24px] border border-black/5 shadow-lg shadow-black/5">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold">我的档案</h2>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                           <PencilIcon className="w-4 h-4" />
                           <span>自动保存</span>
                        </div>
                    </div>
                    <div className="space-y-4 mt-4">
                        <FormField label="昵称">
                           <input type="text" name="name" value={formData.name} onChange={handleInputChange} className={inputStyles} />
                        </FormField>
                        <div className="grid grid-cols-2 gap-4">
                           <FormField label="年龄"><input type="number" name="age" value={formData.age} onChange={handleInputChange} className={inputStyles} /></FormField>
                           <FormField label="性别">
                                <select name="gender" value={formData.gender} onChange={handleInputChange} className={inputStyles}>
                                    <option value="male">男</option>
                                    <option value="female">女</option>
                                    <option value="other">其他</option>
                                </select>
                           </FormField>
                        </div>
                         <div className="grid grid-cols-2 gap-4">
                           <FormField label="身高 (cm)"><input type="number" name="height" value={formData.height} onChange={handleInputChange} className={inputStyles} /></FormField>
                           <FormField label="体重 (kg)"><input type="number" name="weight" value={formData.weight} onChange={handleInputChange} className={inputStyles} /></FormField>
                        </div>
                        <FormField label="活动水平">
                           <select name="activityLevel" value={formData.activityLevel} onChange={handleInputChange} className={inputStyles}>
                               <option value="sedentary">久坐</option>
                               <option value="light">轻度活动</option>
                               <option value="moderate">中度活动</option>
                               <option value="active">高强度活动</option>
                           </select>
                        </FormField>
                         <FormField label="健身目标">
                           <select name="goal" value={formData.goal} onChange={handleInputChange} className={inputStyles}>
                               <option value="fat_loss">减脂</option>
                               <option value="maintain">维持</option>
                               <option value="muscle_gain">增肌</option>
                           </select>
                        </FormField>
                        <FormField label="口味偏好">
                           <div className="flex flex-wrap gap-2 p-2 border border-black/5 rounded-2xl bg-white/70 backdrop-blur-[12px]">
                               {allTasteTags.map(tag => (
                                   <button 
                                     key={tag}
                                     onClick={() => handleTasteToggle(tag)}
                                     className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-colors cursor-pointer hover:opacity-80 ${formData.tastePreferences.includes(tag) ? 'bg-[#CFC7B4] text-white shadow-sm' : 'bg-gray-200 text-gray-700'}`}
                                   >{tag}</button>
                               ))}
                           </div>
                        </FormField>
                    </div>
                 </div>
                 <div className="bg-white/70 backdrop-blur-[12px] p-6 rounded-[24px] border border-black/5 shadow-lg shadow-black/5 text-center">
                     <h3 className="text-lg font-semibold">营养摄入参考</h3>
                     <div className="grid grid-cols-2 gap-4 mt-3">
                        <div>
                           <p className="text-3xl font-bold text-green-600">{Math.round(bmr)}</p>
                           <p className="text-sm text-gray-500">基础代谢 (BMR)</p>
                        </div>
                         <div>
                           <p className="text-3xl font-bold text-orange-600">{Math.round(goalTDEE)}</p>
                           <p className="text-sm text-gray-500">推荐热量 (kcal)</p>
                        </div>
                     </div>
                 </div>
            </div>

            {/* Recommendations Section */}
            <div className="lg:col-span-2 space-y-6">
                <div className="bg-white/70 backdrop-blur-[12px] p-6 rounded-[24px] border border-black/5 shadow-lg shadow-black/5">
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                        <h2 className="text-2xl font-bold">今日智能推荐</h2>
                        <button 
                            onClick={handleGenerateRecommendation}
                            disabled={isLoading}
                            className="bg-gradient-to-r from-[#CFC7B4] to-[#d7e1d3] text-white font-bold py-2.5 px-6 rounded-full hover:shadow-lg transition-all duration-300 disabled:opacity-50 flex items-center justify-center transform hover:-translate-y-0.5"
                        >
                             {isLoading && <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
                             {isLoading ? '生成中...' : '刷新三餐推荐'}
                        </button>
                    </div>
                    <div className="mt-6">
                        {isLoading && <p className="text-center text-gray-500 py-16">正在为您生成个性化菜单，请稍候...</p>}
                        {!isLoading && recommendation && (
                            <div className="space-y-4">
                               <p className="text-gray-600 bg-gray-100/70 p-3 rounded-2xl text-sm">{recommendation.reasoning}</p>
                               <RecommendationCard mealType="早餐" dish={findDish(recommendation.breakfast?.id)} reason={recommendation.breakfast?.reason} />
                               <RecommendationCard mealType="午餐" dish={findDish(recommendation.lunch?.id)} reason={recommendation.lunch?.reason} />
                               <RecommendationCard mealType="晚餐" dish={findDish(recommendation.dinner?.id)} reason={recommendation.dinner?.reason} />
                            </div>
                        )}
                        {!isLoading && !recommendation && (
                            <div className="text-center py-16 text-gray-500">
                                <p className="text-lg">点击按钮，即刻获取为你量身定制的三餐计划！</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileView;