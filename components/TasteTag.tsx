import React from 'react';

const tagColorMap: { [key: string]: string } = {
    // Neutral & Base
    "家常": "bg-gray-200 text-gray-800",
    "清淡": "bg-[#D7E1D3] text-gray-800", // Soft Olive Grey
    "低油": "bg-[#e5ede2] text-gray-700",
    
    // Savory & Strong
    "重口": "bg-[#E6D9C5] text-gray-800",
    "辣": "bg-[#F0D2D1] text-red-900",
    "微辣": "bg-[#F3E1D3] text-orange-900",
    "无辣": "bg-gray-100 text-gray-600",

    // Sweet & Sour
    "甜食": "bg-pink-100 text-pink-800",
    "酸甜": "bg-yellow-100 text-yellow-800",
    
    // Health & Diet
    "素食": "bg-teal-100 text-teal-800",
    "健康": "bg-[#d3e1e1] text-cyan-900",
    "高蛋白": "bg-[#D4DCEB] text-indigo-900",

    // Other
    "高热量": "bg-[#e6c5c5] text-rose-900",
};

const TasteTag: React.FC<{ tag: string }> = ({ tag }) => {
    const colorClasses = tagColorMap[tag] || "bg-gray-100 text-gray-800";
    return (
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colorClasses}`}>
            {tag}
        </span>
    );
};

export default TasteTag;