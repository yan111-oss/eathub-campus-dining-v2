
const zhTranslations = {
    "app_subtitle": "宁波诺丁汉大学校园美食伴侣",
    "nav_restaurants": "餐厅",
    "nav_diary": "营养",
    "nav_reviews": "点评",
    "nav_cocreation": "共建",
    "nav_ai_chat": "AI 助手",
    "nav_profile": "我的"
};

const enTranslations = {
    "app_subtitle": "Your UNNC Campus Dining Companion",
    "nav_restaurants": "Restaurants",
    "nav_diary": "Diary",
    "nav_reviews": "Reviews",
    "nav_cocreation": "Co-Create",
    "nav_ai_chat": "AI Assistant",
    "nav_profile": "Profile"
};

export const translations = {
    'zh-CN': zhTranslations,
    'en-US': enTranslations
};

export type Language = keyof typeof translations;
