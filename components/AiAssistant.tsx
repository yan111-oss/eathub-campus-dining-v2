
import React, { useState, useRef, useEffect, useMemo } from 'react';
import type { AiMessage, Dish, Restaurant } from '../types';
import { getDietRecommendation } from '../services/geminiService';
import { SendIcon } from './icons';
import { DishCard } from './DishCard';

interface AiAssistantProps {
  restaurants: Restaurant[];
  favorites: Set<number>;
  onToggleFavorite: (dishId: number) => void;
  dietLog: Record<string, number[]>;
  onClose: () => void;
}

const AiAssistant: React.FC<AiAssistantProps> = ({ restaurants, favorites, onToggleFavorite, dietLog, onClose }) => {
  const [messages, setMessages] = useState<AiMessage[]>([
    { role: 'assistant', content: '你好！我是你的 AI 营养助手。告诉我你的饮食偏好或热量预算，我可以为你推荐校园美食。例如：“我今天已经吃了800大卡，晚餐想吃点清淡的”' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const allDishes = useMemo(() => restaurants.flatMap(r => r.menu), [restaurants]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage: AiMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage, { role: 'loading', content: '' }]);
    setInput('');
    
    const today = new Date().toISOString().split('T')[0];
    const todaysDishIds = new Set(dietLog[today] || []);
    const todaysDishes = allDishes.filter(d => todaysDishIds.has(d.id));

    const aiResponse = await getDietRecommendation(input, restaurants, todaysDishes);
    
    const assistantMessage: AiMessage = {
      role: 'assistant',
      content: aiResponse.dishes,
      recommendationText: aiResponse.recommendationText
    };

    setMessages(prev => {
      const newMessages = prev.filter(m => m.role !== 'loading');
      return [...newMessages, assistantMessage];
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
        <header className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-3xl">
          <h2 className="text-xl font-bold text-gray-800">AI 营养助手</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-2xl font-light">&times;</button>
        </header>
        
        <main className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-100">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xl ${msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-white text-gray-800'} rounded-2xl p-4 shadow-md`}>
                {msg.role === 'loading' && (
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-75"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-150"></div>
                  </div>
                )}
                {typeof msg.content === 'string' && msg.content}
                {msg.recommendationText && <p className="mb-4">{msg.recommendationText}</p>}
                {Array.isArray(msg.content) && msg.content.length > 0 && (
                   <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                     {/* Fix: Added the required 'onClick' prop to DishCard. Since there's no action to perform on click in this context, an empty function is provided. */}
                     {(msg.content as Dish[]).map(dish => (
                       <DishCard key={dish.id} dish={dish} isFavorite={favorites.has(dish.id)} onToggleFavorite={onToggleFavorite} onClick={() => {}} />
                     ))}
                   </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </main>
        
        <footer className="p-4 border-t bg-white rounded-b-3xl">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="今天想吃点什么？"
              className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={handleSend}
              className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full transition-colors disabled:bg-gray-300"
              disabled={!input.trim()}
            >
              <SendIcon className="w-5 h-5" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AiAssistant;