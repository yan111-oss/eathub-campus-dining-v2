import React, { useState, useMemo, useCallback } from 'react';
import { mockRestaurants, mockUserProfile } from './data/mockData';
import type { Dish, Restaurant, Review, Submission, UserProfile } from './types';
import { HomeIcon, ChartBarIcon, UsersIcon, UserCircleIcon, SparklesIcon } from './components/icons';
import NutritionDiary from './components/NutritionDiary';
import RestaurantView from './components/RestaurantView';
import CoCreationHub from './components/CoCreationHub';
import ProfileView from './components/ProfileView';
import AiChatView from './components/AiChatView';
import { translations, Language } from './locales/i18n';

type View = 'restaurants' | 'diary' | 'cocreation' | 'ai_chat' | 'profile';

const App: React.FC = () => {
  const [view, setView] = useState<View>('restaurants');
  const [restaurants, setRestaurants] = useState<Restaurant[]>(mockRestaurants);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [dietLog, setDietLog] = useState<Record<string, number[]>>({});
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>(mockUserProfile);
  const [language, setLanguage] = useState<Language>('zh-CN');

  const t = useCallback((key: keyof typeof translations['zh-CN']) => {
    return translations[language][key] || key;
  }, [language]);

  const allDishes = useMemo(() => restaurants.flatMap(r => r.menu), [restaurants]);
  const todaysDishes = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const todaysDishIds = new Set(dietLog[today] || []);
    return allDishes.filter(d => todaysDishIds.has(d.id));
  }, [dietLog, allDishes]);

  const handleToggleFavorite = (dishId: number) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(dishId)) {
        newFavorites.delete(dishId);
      } else {
        newFavorites.add(dishId);
      }
      return newFavorites;
    });
  };

  const handleAddReview = (dishId: number, newReview: Omit<Review, 'id' | 'createdAt'>) => {
    setRestaurants(prevRestaurants => {
      const newRestaurants = prevRestaurants.map(r => ({
        ...r,
        menu: r.menu.map(d => {
          if (d.id === dishId) {
            const newReviews = [...d.reviews, { ...newReview, id: Date.now(), createdAt: new Date().toISOString() }];
            const totalRating = newReviews.reduce((acc, review) => acc + review.rating, 0);
            const averageRating = totalRating / newReviews.length;
            return {
              ...d,
              reviews: newReviews,
              rating: parseFloat(averageRating.toFixed(1)),
            };
          }
          return d;
        }),
      }));
      return newRestaurants;
    });
  };
  
  const handleAddSubmission = (submission: Omit<Submission, 'id' | 'createdAt' | 'status'>) => {
    const newSubmission: Submission = {
        ...submission,
        id: `sub_${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: 'pending',
    };
    setSubmissions(prev => [newSubmission, ...prev]);
  };

  const Header = () => (
    <header className="sticky top-0 z-40 bg-gradient-to-b from-[#F6F5F3] via-[#F6F5F3]/80 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">
            Eathub
        </h1>
        <div className="text-sm">
            <select onChange={(e) => setLanguage(e.target.value as Language)} value={language} className="bg-transparent rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-[#CFC7B4]">
                <option value="zh-CN">🇨🇳</option>
                <option value="en-US">🇬🇧</option>
            </select>
        </div>
      </div>
    </header>
  );

  const renderView = () => {
    switch(view) {
      case 'restaurants':
        return <RestaurantView
          restaurants={restaurants}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onAddReview={handleAddReview}
        />;
      case 'diary':
        return <NutritionDiary
          dietLog={dietLog}
          setDietLog={setDietLog}
          allDishes={allDishes}
        />;
      case 'cocreation':
        return <CoCreationHub
            submissions={submissions}
            onAddSubmission={handleAddSubmission}
        />;
      case 'ai_chat':
        return <AiChatView
            userProfile={userProfile}
            dietLog={todaysDishes}
            restaurants={restaurants}
        />;
      case 'profile':
        return <ProfileView
            userProfile={userProfile}
            onUpdateProfile={setUserProfile}
            allDishes={allDishes}
        />
      default:
        return <div className="text-center p-8">加载错误...</div>;
    }
  }

  const NavButton: React.FC<{
    targetView: View;
    currentView: View;
    setView: (view: View) => void;
    icon: React.ReactNode;
    label: string;
  }> = ({ targetView, currentView, setView, icon, label }) => {
    const isActive = currentView === targetView;
    return (
        <button 
            onClick={() => setView(targetView)}
            className="flex flex-col items-center justify-center gap-1 w-16 h-16 text-xs transition-all duration-300 ease-in-out transform focus:outline-none group"
            aria-label={label}
        >
            <div className={`w-14 h-14 flex items-center justify-center rounded-full transition-all duration-300 ease-in-out relative bg-gradient-to-br from-white to-[#F5F4F1] shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)] group-hover:scale-105 group-active:scale-95 ${isActive ? 'shadow-[0_4px_12px_rgba(0,0,0,0.1)]' : 'shadow-[0_2px_4px_rgba(0,0,0,0.05)]'}`}>
               <div className={`absolute inset-0 rounded-full transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{background: 'radial-gradient(circle, rgba(207,199,180,0.25) 0%, rgba(207,199,180,0) 60%)'}}></div>
               <div className={`transition-colors duration-300 ${isActive ? 'text-[#CFC7B4]' : 'text-[#2C2C2C]'}`}>
                 {icon}
               </div>
            </div>
        </button>
    );
  };
  
  return (
    <div className="min-h-screen pb-28">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderView()}
      </main>
      
      <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-sm">
          <div className="flex items-center justify-around bg-white/65 backdrop-blur-[18px] shadow-[0_4px_16px_rgba(0,0,0,0.06)] rounded-[32px] p-2">
            <NavButton targetView="restaurants" currentView={view} setView={setView} icon={<HomeIcon className="w-6 h-6" />} label={t('nav_restaurants')} />
            <NavButton targetView="diary" currentView={view} setView={setView} icon={<ChartBarIcon className="w-6 h-6" />} label={t('nav_diary')} />
            <NavButton targetView="ai_chat" currentView={view} setView={setView} icon={<SparklesIcon className="w-6 h-6" />} label={t('nav_ai_chat')} />
            <NavButton targetView="cocreation" currentView={view} setView={setView} icon={<UsersIcon className="w-6 h-6" />} label={t('nav_cocreation')} />
            <NavButton targetView="profile" currentView={view} setView={setView} icon={<UserCircleIcon className="w-6 h-6" />} label={t('nav_profile')} />
          </div>
      </nav>
    </div>
  );
};

export default App;