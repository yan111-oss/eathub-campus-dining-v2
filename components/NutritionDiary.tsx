import React, { useState, useMemo } from 'react';
import type { Dish } from '../types';
import { PlusIcon, XMarkIcon } from './icons';
import AddDishModal from './AddDishModal';

// --- Helper Components ---

const StatCard: React.FC<{ title: string; value: string; unit: string; color: string; progress: number; goal: string }> = ({ title, value, unit, color, progress, goal }) => (
    <div className="bg-white/70 backdrop-blur-[12px] border border-black/5 p-4 rounded-[24px] shadow-lg shadow-black/5 flex flex-col justify-between">
        <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-gray-800">
                {value} <span className="text-base font-normal text-gray-600">{unit}</span>
            </p>
        </div>
        <div className="mt-3">
            <div className="bg-gray-200 rounded-full h-2 w-full overflow-hidden">
                <div className={`h-2 rounded-full ${color}`} style={{ width: `${progress}%` }}></div>
            </div>
            <p className="text-right text-xs text-gray-400 mt-1">目标: {goal}</p>
        </div>
    </div>
);

// --- Main Component ---

interface NutritionDiaryProps {
  dietLog: Record<string, number[]>;
  setDietLog: React.Dispatch<React.SetStateAction<Record<string, number[]>>>;
  allDishes: Dish[];
}

const NutritionDiary: React.FC<NutritionDiaryProps> = ({ dietLog, setDietLog, allDishes }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const dishesForSelectedDate = useMemo(() => {
    const dishIds = new Set(dietLog[selectedDate] || []);
    return allDishes.filter(dish => dishIds.has(dish.id));
  }, [dietLog, selectedDate, allDishes]);

  const nutritionSummary = useMemo(() => {
    return dishesForSelectedDate.reduce(
      (acc, dish) => {
        acc.calories += dish.calories;
        acc.protein += dish.protein;
        acc.carbs += dish.carbs;
        acc.fat += dish.fat;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }, [dishesForSelectedDate]);

  const goals = { calories: 2000, protein: 120, carbs: 250, fat: 70 };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value);
  };

  const handleAddDishes = (dishIds: number[]) => {
    setDietLog(prevLog => {
        const newLog = { ...prevLog };
        const currentDishes = new Set(newLog[selectedDate] || []);
        dishIds.forEach(id => currentDishes.add(id));
        newLog[selectedDate] = Array.from(currentDishes);
        return newLog;
    });
  };

  const handleRemoveDish = (dishId: number) => {
    setDietLog(prevLog => {
        const newLog = { ...prevLog };
        const currentDishes = (newLog[selectedDate] || []).filter(id => id !== dishId);
        if (currentDishes.length > 0) {
            newLog[selectedDate] = currentDishes;
        } else {
            delete newLog[selectedDate];
        }
        return newLog;
    })
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">我的营养日记</h2>
            <input 
                type="date" 
                value={selectedDate}
                onChange={handleDateChange}
                className="border border-black/5 bg-white/70 backdrop-blur-[12px] rounded-2xl px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CFC7B4]"
            />
        </div>
      </div>
      
      {/* Nutrition Summary */}
      <div className="bg-gradient-to-br from-[#F0EBE3]/70 to-[#E0E7E2]/70 backdrop-blur-[12px] border border-black/5 p-6 rounded-[24px] shadow-lg shadow-black/5">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">今日摄入</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="总热量" value={nutritionSummary.calories.toFixed(0)} unit="kcal" color="bg-orange-400" progress={(nutritionSummary.calories/goals.calories)*100} goal={`${goals.calories} kcal`} />
            <StatCard title="蛋白质" value={nutritionSummary.protein.toFixed(1)} unit="g" color="bg-green-400" progress={(nutritionSummary.protein/goals.protein)*100} goal={`${goals.protein} g`} />
            <StatCard title="碳水化合物" value={nutritionSummary.carbs.toFixed(1)} unit="g" color="bg-blue-400" progress={(nutritionSummary.carbs/goals.carbs)*100} goal={`${goals.carbs} g`} />
            <StatCard title="脂肪" value={nutritionSummary.fat.toFixed(1)} unit="g" color="bg-yellow-400" progress={(nutritionSummary.fat/goals.fat)*100} goal={`${goals.fat} g`} />
          </div>
      </div>

      {/* Dish Details */}
      <div className="bg-white/70 backdrop-blur-[12px] border border-black/5 p-6 rounded-[24px] shadow-lg shadow-black/5">
          <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-700">菜品明细</h3>
              <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-[#CFC7B4] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#bcae96] transition-colors shadow-md">
                  <PlusIcon className="w-5 h-5"/>
                  添加菜品
              </button>
          </div>
          {dishesForSelectedDate.length > 0 ? (
            <ul className="space-y-3">
                {dishesForSelectedDate.map(dish => (
                    <li key={dish.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50/50 transition-colors">
                        <div className="flex items-center gap-4">
                            <img src={dish.imageUrl} alt={dish.name} className="w-12 h-12 rounded-lg object-cover"/>
                            <div>
                                <p className="font-semibold text-gray-800">{dish.chineseName}</p>
                                <p className="text-sm text-gray-500">{dish.calories} kcal</p>
                            </div>
                        </div>
                        <button onClick={() => handleRemoveDish(dish.id)} className="text-gray-400 hover:text-red-500 p-1 rounded-full">
                           <XMarkIcon className="w-5 h-5" />
                        </button>
                    </li>
                ))}
            </ul>
          ) : (
            <div className="text-center py-10 text-gray-500">
                <p>今天还没有记录任何食物。</p>
                <p>点击 "添加菜品" 开始记录吧！</p>
            </div>
          )}
      </div>

      {isModalOpen && (
        <AddDishModal 
            allDishes={allDishes}
            onClose={() => setIsModalOpen(false)}
            onAddDishes={handleAddDishes}
        />
      )}
    </div>
  );
};

export default NutritionDiary;