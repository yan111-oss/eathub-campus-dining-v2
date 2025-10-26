import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage, Dish, Restaurant, UserProfile } from '../types';
import { SendIcon, SparklesIcon, TrashIcon } from './icons';
import { getBilingualChatResponse } from '../services/geminiService';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface AiChatViewProps {
  userProfile: UserProfile;
  dietLog: Dish[];
  restaurants: Restaurant[];
}

const initialMessage: ChatMessage = {
    id: 'init1',
    role: 'assistant',
    content: {
        zh: "你好！我是你的专属校园餐饮助手。你可以问我任何关于营养、菜品或餐厅的问题。",
        en: "Hello! I'm your dedicated campus dining assistant. You can ask me anything about nutrition, dishes, or restaurants."
    }
};

const AiChatView: React.FC<AiChatViewProps> = ({ userProfile, dietLog, restaurants }) => {
    const [messages, setMessages] = useLocalStorage<ChatMessage[]>('eathub_chat_history', [initialMessage]);
    const [input, setInput] = useState('');
    const [isBilingual, setIsBilingual] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: ChatMessage = { id: `user_${Date.now()}`, role: 'user', content: input };
        const loadingMessage: ChatMessage = { id: `load_${Date.now()}`, role: 'loading', content: '' };
        
        setMessages(prev => [...prev, userMessage, loadingMessage]);
        setInput('');

        const aiResponseContent = await getBilingualChatResponse(input, userProfile, dietLog, restaurants);
        
        const assistantMessage: ChatMessage = {
            id: `asst_${Date.now()}`,
            role: 'assistant',
            content: aiResponseContent,
        };
        
        setMessages(prev => {
            const newMessages = prev.filter(m => m.role !== 'loading');
            return [...newMessages, assistantMessage];
        });
    };
    
    const handleClearHistory = () => {
        setMessages([initialMessage]);
    }

    return (
        <div className="flex flex-col h-[calc(100vh-220px)] bg-white/70 backdrop-blur-[12px] rounded-[24px] border border-black/5 shadow-lg shadow-black/5">
             <header className="p-4 border-b border-black/5 flex justify-between items-center bg-gray-50/50 rounded-t-[24px]">
                <div className="flex items-center gap-2">
                    <SparklesIcon className="w-6 h-6 text-[#CFC7B4]" />
                    <h2 className="text-xl font-bold text-gray-800">AI 餐饮助手</h2>
                </div>
                <div className="flex items-center space-x-4 text-sm">
                     <button onClick={handleClearHistory} className="text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1">
                        <TrashIcon className="w-4 h-4"/>
                        <span>清除记录</span>
                     </button>
                    <div className="flex items-center space-x-2">
                        <span className={`font-medium ${isBilingual ? 'text-[#CFC7B4]' : 'text-gray-500'}`}>🌐 中英双语</span>
                        <button onClick={() => setIsBilingual(!isBilingual)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isBilingual ? 'bg-[#CFC7B4]' : 'bg-gray-300'}`}>
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${isBilingual ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                    </div>
                </div>
            </header>
            
            <main className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex items-end gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'assistant' && (
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D7E1D3] to-[#CFC7B4] flex items-center justify-center flex-shrink-0 shadow-sm">
                               <SparklesIcon className="w-5 h-5 text-white" />
                            </div>
                        )}
                        <div className={`max-w-xl w-fit rounded-[20px] p-4 shadow-md transition-all ${msg.role === 'user' ? 'bg-[#CFC7B4] text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none'}`}>
                           {msg.role === 'loading' && (
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-75"></div>
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></div>
                                </div>
                           )}
                           {typeof msg.content === 'string' && <p>{msg.content}</p>}
                           {typeof msg.content === 'object' && (
                                <div className="space-y-3">
                                    <p>{msg.content.zh}</p>
                                    {isBilingual && <p className="text-sm opacity-70 border-t border-gray-200/80 pt-2 mt-2 font-light">{msg.content.en}</p>}
                                </div>
                           )}
                        </div>
                    </div>
                ))}
                 <div ref={messagesEndRef} />
            </main>

            <footer className="p-4 border-t border-black/5 bg-white/30 backdrop-blur-sm rounded-b-[24px]">
                <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      placeholder="今天想吃什么？(What to eat today?)"
                      className="w-full px-4 py-3 bg-white/70 backdrop-blur-[12px] border border-black/5 rounded-full focus:outline-none focus:ring-2 focus:ring-[#CFC7B4] shadow-inner shadow-black/5"
                    />
                    <button
                      onClick={handleSend}
                      className="bg-[#CFC7B4] hover:bg-[#bcae96] text-white p-3 rounded-full transition-colors disabled:bg-gray-300 transform hover:scale-110"
                      disabled={!input.trim()}
                    >
                      <SendIcon className="w-6 h-6" />
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default AiChatView;