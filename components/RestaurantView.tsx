import React, { useState, useMemo } from 'react';
import type { Dish, Restaurant, Review } from '../types';
import { RestaurantCard } from './RestaurantCard';
import { DishCard } from './DishCard';
import { BackIcon, HeartIcon } from './icons';
import DishDetailView from './DishDetailView';
import RestaurantListItem from './RestaurantListItem';
import DishListItem from './DishListItem';

interface RestaurantViewProps {
  restaurants: Restaurant[];
  favorites: Set<number>;
  onToggleFavorite: (dishId: number) => void;
  onAddReview: (dishId: number, newReview: Omit<Review, 'id' | 'createdAt'>) => void;
}

const RestaurantView: React.FC<RestaurantViewProps> = ({ restaurants, favorites, onToggleFavorite, onAddReview }) => {
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const favoriteDishes = useMemo(() => {
    return restaurants.flatMap(r => r.menu).filter(d => favorites.has(d.id));
  }, [restaurants, favorites]);

  const handleSelectDish = (dish: Dish) => {
    const freshDish = restaurants
      .flatMap(r => r.menu)
      .find(d => d.id === dish.id);
    setSelectedDish(freshDish || dish);
  };

  if (selectedDish) {
    return (
      <DishDetailView 
        dish={selectedDish} 
        onBack={() => setSelectedDish(null)}
        onAddReview={onAddReview}
      />
    );
  }

  if (selectedRestaurant) {
    return (
      <div>
        <div className="flex justify-between items-start mb-4">
            <div>
                <h2 className="text-3xl font-bold text-gray-900">{selectedRestaurant.chineseName}</h2>
                <p className="text-lg text-gray-500">{selectedRestaurant.name}</p>
            </div>
            <button 
              onClick={() => setSelectedRestaurant(null)} 
              className="flex items-center gap-2 text-gray-600 font-semibold hover:text-[#CFC7B4] transition-colors"
            >
              <BackIcon className="w-5 h-5" />
              返回
            </button>
        </div>
         <div className="flex justify-end mb-4">
            <ViewModeToggle viewMode={viewMode} setViewMode={setViewMode} />
        </div>
        <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "flex flex-col gap-4"}>
          {selectedRestaurant.menu.map(dish => (
            viewMode === 'grid' ? (
                <DishCard 
                  key={dish.id} 
                  dish={dish} 
                  isFavorite={favorites.has(dish.id)}
                  onToggleFavorite={onToggleFavorite}
                  onClick={() => handleSelectDish(dish)}
                />
            ) : (
                <DishListItem
                  key={dish.id} 
                  dish={dish} 
                  isFavorite={favorites.has(dish.id)}
                  onToggleFavorite={onToggleFavorite}
                  onClick={() => handleSelectDish(dish)}
                />
            )
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
        <div>
            <h2 className="text-2xl font-bold text-gray-800">{showFavorites ? "我的收藏" : "餐厅列表"}</h2>
            <p className="text-gray-500 text-sm">{showFavorites ? `共收藏了 ${favorites.size} 道菜品` : "发现校园内的美食天地"}</p>
        </div>
        <div className="flex items-center gap-2">
            <ViewModeToggle viewMode={viewMode} setViewMode={setViewMode} />
            <button
              onClick={() => setShowFavorites(prev => !prev)}
              className="px-4 py-2 rounded-full flex items-center gap-2 transition-colors bg-white/70 backdrop-blur-[12px] border border-black/5 shadow-md text-gray-700 hover:bg-gray-50/50"
            >
              <HeartIcon className={`w-5 h-5 transition-colors ${showFavorites ? 'text-red-500' : 'text-gray-400'}`} />
              <span>{showFavorites ? '全部餐厅' : `收藏夹`}</span>
            </button>
        </div>
      </div>

      {showFavorites ? (
        favoriteDishes.length > 0 ? (
          <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "flex flex-col gap-4"}>
            {favoriteDishes.map(dish => (
               viewMode === 'grid' ? (
                    <DishCard 
                        key={dish.id} 
                        dish={dish} 
                        isFavorite={favorites.has(dish.id)}
                        onToggleFavorite={onToggleFavorite}
                        onClick={() => handleSelectDish(dish)}
                    />
                ) : (
                    <DishListItem
                        key={dish.id} 
                        dish={dish} 
                        isFavorite={favorites.has(dish.id)}
                        onToggleFavorite={onToggleFavorite}
                        onClick={() => handleSelectDish(dish)}
                    />
                )
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-500">
             <HeartIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" />
             <p className="text-xl">你的收藏夹是空的</p>
             <p>点击菜品上的心形图标来收藏你喜欢的食物吧！</p>
          </div>
        )
      ) : (
        <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" : "flex flex-col gap-4"}>
          {restaurants.map(restaurant => (
             viewMode === 'grid' ? (
                <RestaurantCard 
                  key={restaurant.id} 
                  restaurant={restaurant} 
                  onClick={() => setSelectedRestaurant(restaurant)}
                />
             ) : (
                <RestaurantListItem
                  key={restaurant.id} 
                  restaurant={restaurant} 
                  onClick={() => setSelectedRestaurant(restaurant)}
                />
             )
          ))}
        </div>
      )}
    </>
  );
};

const ViewModeToggle: React.FC<{viewMode: 'grid' | 'list', setViewMode: (mode: 'grid' | 'list') => void}> = ({ viewMode, setViewMode }) => {
    return (
        <div className="flex items-center p-1 rounded-full bg-gray-200/80">
            <button onClick={() => setViewMode('list')} className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${viewMode === 'list' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}>
                列表
            </button>
            <button onClick={() => setViewMode('grid')} className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${viewMode === 'grid' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}>
                网格
            </button>
        </div>
    );
};


export default RestaurantView;