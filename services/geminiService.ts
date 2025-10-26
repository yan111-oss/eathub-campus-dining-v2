
import { GoogleGenAI, Type } from "@google/genai";
import type { Dish, Restaurant, UserProfile } from "../types";
import { calculateTDEE } from '../utils/nutritionCalculations';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const mealPlanResponseSchema = {
    type: Type.OBJECT,
    properties: {
        reasoning: {
            type: Type.STRING,
            description: "对今日推荐菜单的总体解释，说明为什么这样搭配。使用中文，语气友好。"
        },
        breakfast: {
            type: Type.OBJECT,
            properties: { id: { type: Type.NUMBER }, reason: { type: Type.STRING }},
            description: "早餐推荐菜品的ID和推荐理由"
        },
        lunch: {
            type: Type.OBJECT,
            properties: { id: { type: Type.NUMBER }, reason: { type: Type.STRING }},
            description: "午餐推荐菜品的ID和推荐理由"
        },
        dinner: {
            type: Type.OBJECT,
            properties: { id: { type: Type.NUMBER }, reason: { type: Type.STRING }},
            description: "晚餐推荐菜品的ID和推荐理由"
        }
    },
    required: ["reasoning", "breakfast", "lunch", "dinner"]
};

const bilingualChatResponseSchema = {
    type: Type.OBJECT,
    properties: {
        response: {
            type: Type.OBJECT,
            properties: {
                zh: { type: Type.STRING, description: "The helpful and informative response in Chinese." },
                en: { type: Type.STRING, description: "The helpful and informative response in English." }
            },
            required: ["zh", "en"]
        }
    },
    required: ["response"]
};

// Fix: Add schema for diet recommendation response
const dietRecommendationResponseSchema = {
    type: Type.OBJECT,
    properties: {
        recommendationText: {
            type: Type.STRING,
            description: "对推荐菜品的友好解释，说明为什么推荐这些。使用中文。"
        },
        dishes: {
            type: Type.ARRAY,
            description: "一个包含推荐菜品ID的数组。数组可以为空。",
            items: {
                type: Type.NUMBER,
            }
        }
    },
    required: ["recommendationText", "dishes"]
};


export const getMealPlanRecommendation = async (
  profile: UserProfile,
  allDishes: Dish[]
): Promise<any> => {
    if (!API_KEY) {
        return {
            reasoning: "由于未配置API密钥，这是一个模拟回复。根据您的减脂目标和清淡口味，我们为您搭配了营养均衡的一天。",
            breakfast: { id: 303, reason: "牛油果吐司是健康脂肪和碳水的优质来源，开启活力一天。" },
            lunch: { id: 301, reason: "藜麦沙拉碗富含纤维和蛋白质，饱腹感强且热量低。" },
            dinner: { id: 102, reason: "清蒸鲈鱼是优质蛋白质，脂肪含量低，适合减脂期的晚餐。" }
        };
    }

    const tdee = calculateTDEE(profile);
    const goalMap = {
        fat_loss: `减脂 (目标热量约 ${Math.round(tdee * 0.85)} kcal)`,
        maintain: `维持体重 (目标热量约 ${tdee} kcal)`,
        muscle_gain: `增肌 (目标热量约 ${Math.round(tdee * 1.15)} kcal)`,
    }

    const simplifiedDishes = allDishes.map(d => ({
        id: d.id,
        name: d.chineseName,
        calories: d.calories,
        protein: d.protein,
        carbs: d.carbs,
        fat: d.fat,
        taste_tags: d.taste_tags
    }));

    const prompt = `
        你是一位专业的校园营养师。请根据以下用户档案和校园食堂提供的菜品列表，为用户生成一份个性化的一日三餐（早餐、午餐、晚餐）推荐。

        用户档案:
        - 性别: ${profile.gender}
        - 年龄: ${profile.age}
        - 身高: ${profile.height} cm
        - 体重: ${profile.weight} kg
        - 健身目标: ${goalMap[profile.goal]}
        - 口味偏好: ${profile.tastePreferences.join(', ')}

        要求:
        1.  为早、午、晚三餐各推荐一道最合适的菜品。不要重复推荐。
        2.  总热量应接近用户的目标热量。
        3.  菜品选择需尽可能匹配用户的口味偏好。
        4.  确保三餐营养均衡，特别是蛋白质的摄入。
        5.  为每一餐的推荐提供一个简短而有说服力的理由。
        6.  在总体解释中，总结为什么这套搭配适合该用户。
        7.  输出必须是遵循指定 schema 的 JSON 格式。

        校园菜品列表 (JSON):
        ${JSON.stringify(simplifiedDishes)}
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: mealPlanResponseSchema,
            },
        });
        return JSON.parse(response.text);
    } catch (error) {
        console.error("Error fetching Gemini meal plan:", error);
        return {
            reasoning: "抱歉，AI推荐服务暂时遇到问题，请稍后再试。",
            breakfast: null,
            lunch: null,
            dinner: null,
        };
    }
};

// Fix: Add getDietRecommendation function for AiAssistant component
export const getDietRecommendation = async (
    query: string,
    restaurants: Restaurant[],
    todaysDishes: Dish[]
): Promise<{ recommendationText: string; dishes: Dish[] }> => {
    const allDishes = restaurants.flatMap(r => r.menu);

    if (!API_KEY) {
        return {
            recommendationText: "由于未配置API密钥，这是一个模拟回复。根据您的要求，我们推荐以下清淡菜品：",
            dishes: allDishes.filter(d => d.taste_tags.includes("清淡")).slice(0, 2)
        };
    }
    
    const simplifiedAllDishes = allDishes.map(d => ({
        id: d.id,
        name: d.chineseName,
        calories: d.calories,
        protein: d.protein,
        taste_tags: d.taste_tags
    }));

    const simplifiedTodaysDishes = todaysDishes.map(d => ({
        name: d.chineseName,
        calories: d.calories
    }));

    const prompt = `
        你是一位校园营养助手。根据用户的请求、用户今天已吃的食物以及可用的菜品列表，为用户推荐一些合适的菜品。

        用户请求: "${query}"

        用户今日已摄入:
        ${todaysDishes.length > 0 ? JSON.stringify(simplifiedTodaysDishes) : "无记录"}

        可用菜品列表 (JSON):
        ${JSON.stringify(simplifiedAllDishes)}

        要求:
        1. 理解用户的意图，比如他们是想吃清淡的、高蛋白的，还是有热量限制。
        2. 根据用户请求和今日已摄入情况，从可用菜品列表中选择1到3个最合适的菜品。
        3. 在 'recommendationText' 中用友好和鼓励的语气解释为什么推荐这些菜品。
        4. 在 'dishes' 数组中返回推荐菜品的ID。如果找不到合适的，可以返回空数组。
        5. 输出必须是遵循指定 schema 的 JSON 格式。
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: dietRecommendationResponseSchema,
            },
        });
        const parsed = JSON.parse(response.text);
        const recommendedDishes = allDishes.filter(d => parsed.dishes.includes(d.id));
        return {
            recommendationText: parsed.recommendationText,
            dishes: recommendedDishes
        };
    } catch (error) {
        console.error("Error fetching Gemini diet recommendation:", error);
        return {
            recommendationText: "抱歉，AI推荐服务暂时遇到问题，请稍后再试。",
            dishes: []
        };
    }
};

export const getBilingualChatResponse = async (
    userQuestion: string,
    userProfile: UserProfile,
    dietLog: Dish[],
    restaurants: Restaurant[]
): Promise<{ zh: string; en: string }> => {
    if (!API_KEY) {
        return {
            zh: "你好！由于API密钥未配置，这是一个模拟的AI回复。请检查你的设置。",
            en: "Hello! This is a mock AI response because the API key is not configured. Please check your setup."
        };
    }

    const today = new Date();
    const dayOfWeek = today.toLocaleDateString('en-US', { weekday: 'short' }); // e.g., "Mon"
    const isWeekend = dayOfWeek === 'Sat' || dayOfWeek === 'Sun';

    const simplifiedRestaurants = restaurants.map(r => ({
        id: r.id,
        name: r.chineseName,
        cuisine: r.cuisine,
        rating: r.rating,
        menu: r.menu.map(d => ({ id: d.id, name: d.chineseName, calories: d.calories, taste_tags: d.taste_tags })),
        open_hours: r.open_hours,
    }));
    
    const dietHistorySummary = dietLog.reduce((acc, dish) => {
        acc.calories += dish.calories;
        acc.protein += dish.protein;
        acc.carbs += dish.carbs;
        acc.fat += dish.fat;
        return acc;
    }, { calories: 0, protein: 0, carbs: 0, fat: 0 });

    const prompt = `
        You are Eathub, an intelligent campus dining assistant. Your task is to provide a helpful and concise response to the user's question, and you MUST reply in both Chinese (zh) and English (en).

        Current Context:
        - Current Time: ${today.toLocaleString()}
        - Today is a ${isWeekend ? 'weekend' : 'weekday'}.

        User Profile:
        ${JSON.stringify(userProfile)}

        User's Dietary Intake Today:
        ${JSON.stringify(dietHistorySummary)}
        (Total calories consumed so far: ${dietHistorySummary.calories} kcal)

        Available Campus Restaurant Data (including menu and opening hours):
        ${JSON.stringify(simplifiedRestaurants)}

        User's Question: "${userQuestion}"

        Based on all the provided context, answer the user's question. Your response must be in a JSON format that strictly follows the provided schema. Be conversational, friendly, and helpful. If asked for a recommendation, consider the user's profile, taste preferences, dietary goals, what they have already eaten today, and which restaurants are currently open.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: bilingualChatResponseSchema,
            },
        });
        const parsed = JSON.parse(response.text);
        return parsed.response;
    } catch (error) {
        console.error("Error fetching Gemini chat response:", error);
        return {
            zh: "抱歉，我在处理你的请求时遇到了问题。请稍后再试。",
            en: "Sorry, I encountered a problem while processing your request. Please try again later."
        };
    }
};