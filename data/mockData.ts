import type { Restaurant, Dish, Review, UserProfile } from '../types';

const rawRestaurantsData: (Omit<Restaurant, 'menu' | 'open_hours'> & { 
    menu: (Omit<Dish, 'rating' | 'reviews' | 'taste_tags'> & { reviews: Omit<Review, 'id'>[], rating?: number, taste_tags: string[] })[];
    open_hours: Restaurant['open_hours'];
})[] = [
  {
    id: 1,
    name: "Student Cafeteria A",
    chineseName: "学生A食堂",
    cuisine: "Chinese Cuisine",
    rating: 4.2,
    imageUrl: "https://picsum.photos/seed/cafa/600/400",
    open_hours: [
        { day: "Mon-Fri", open: "07:00", close: "09:30" },
        { day: "Mon-Fri", open: "11:00", close: "14:00" },
        { day: "Mon-Fri", open: "17:00", close: "20:30" },
        { day: "Sat-Sun", open: "08:00", close: "13:00" },
        { day: "Sat-Sun", open: "17:00", close: "20:00" },
    ],
    menu: [
      {
        id: 101,
        name: "Spicy Chicken",
        chineseName: "辣子鸡",
        description: "A classic Sichuan dish with crispy chicken and chili peppers.",
        calories: 850,
        protein: 45,
        carbs: 20,
        fat: 65,
        price: 28,
        imageUrl: "https://picsum.photos/seed/spicychicken/400/300",
        taste_tags: ["重口", "辣"],
        reviews: [
          { author: "张伟", rating: 5, comment: "非常正宗，够辣！", createdAt: "2024-07-20T10:00:00Z" },
          { author: "李静", rating: 4, comment: "好吃，但有点油。", createdAt: "2024-07-19T14:30:00Z" },
        ],
      },
      {
        id: 102,
        name: "Steamed Fish with Soy Sauce",
        chineseName: "清蒸鲈鱼",
        description: "Healthy and light steamed sea bass with ginger and green onions.",
        calories: 450,
        protein: 60,
        carbs: 5,
        fat: 20,
        price: 35,
        rating: 4.5,
        imageUrl: "https://picsum.photos/seed/steamedfish/400/300",
        taste_tags: ["清淡", "低油"],
        reviews: [
          { author: "王芳", rating: 5, comment: "鱼很新鲜，味道好极了。", createdAt: "2024-07-21T12:00:00Z" },
        ],
      },
      {
        id: 103,
        name: "Mapo Tofu",
        chineseName: "麻婆豆腐",
        description: "Soft tofu in a spicy and flavorful sauce.",
        calories: 550,
        protein: 25,
        carbs: 15,
        fat: 40,
        price: 18,
        rating: 4.6,
        imageUrl: "https://picsum.photos/seed/mapotofu/400/300",
        taste_tags: ["家常", "微辣"],
        reviews: [],
      },
    ],
  },
  {
    id: 2,
    name: "Campus Western Restaurant",
    chineseName: "校园西餐厅",
    cuisine: "Western",
    rating: 4.5,
    imageUrl: "https://picsum.photos/seed/west/600/400",
    open_hours: [
        { day: "Mon-Sun", open: "11:30", close: "21:00" },
    ],
    menu: [
      {
        id: 201,
        name: "Beef Burger with Fries",
        chineseName: "牛肉汉堡配薯条",
        description: "Juicy beef patty with fresh lettuce, tomato, and a side of crispy fries.",
        calories: 1100,
        protein: 50,
        carbs: 80,
        fat: 60,
        price: 45,
        imageUrl: "https://picsum.photos/seed/burger/400/300",
        taste_tags: ["重口", "高热量"],
        reviews: [
            { author: "Liu Yang", rating: 5, comment: "Best burger on campus!", createdAt: "2024-07-22T18:00:00Z" },
            { author: "Chen Hao", rating: 4, comment: "A bit greasy, but delicious.", createdAt: "2024-07-21T19:30:00Z" },
        ],
      },
      {
        id: 202,
        name: "Caesar Salad with Grilled Chicken",
        chineseName: "凯撒沙拉配烤鸡胸",
        description: "A healthy and classic Caesar salad topped with grilled chicken breast.",
        calories: 380,
        protein: 40,
        carbs: 10,
        fat: 20,
        price: 32,
        rating: 4.4,
        imageUrl: "https://picsum.photos/seed/salad/400/300",
        taste_tags: ["清淡", "健康", "素食"],
        reviews: [],
      },
      {
        id: 203,
        name: "Spaghetti Bolognese",
        chineseName: "意式肉酱面",
        description: "Classic Italian pasta with a rich meat and tomato sauce.",
        calories: 720,
        protein: 35,
        carbs: 90,
        fat: 25,
        price: 38,
        rating: 4.6,
        imageUrl: "https://picsum.photos/seed/spaghetti/400/300",
        taste_tags: ["家常", "酸甜"],
        reviews: [],
      },
    ],
  },
  {
    id: 3,
    name: "Healthy Corner",
    chineseName: "健康轻食角",
    cuisine: "Healthy/Light",
    rating: 4.8,
    imageUrl: "https://picsum.photos/seed/health/600/400",
    open_hours: [
        { day: "Mon-Fri", open: "10:00", close: "19:00" },
    ],
    menu: [
      {
        id: 301,
        name: "Quinoa Salad Bowl",
        chineseName: "藜麦沙拉碗",
        description: "Nutritious bowl with quinoa, mixed greens, avocado, and a light vinaigrette.",
        calories: 320,
        protein: 15,
        carbs: 40,
        fat: 12,
        price: 30,
        imageUrl: "https://picsum.photos/seed/quinoa/400/300",
        taste_tags: ["清淡", "素食", "健康"],
        reviews: [],
      },
      {
        id: 302,
        name: "Grilled Salmon with Asparagus",
        chineseName: "烤三文鱼配芦笋",
        description: "Perfectly grilled salmon fillet with a side of fresh asparagus.",
        calories: 480,
        protein: 50,
        carbs: 10,
        fat: 28,
        price: 55,
        rating: 4.8,
        imageUrl: "https://picsum.photos/seed/salmon/400/300",
        taste_tags: ["清淡", "低油", "高蛋白"],
        reviews: [
            { author: "Zhao Lin", rating: 5, comment: "The salmon was cooked perfectly. Highly recommend!", createdAt: "2024-07-22T13:00:00Z" },
        ],
      },
      {
        id: 303,
        name: "Avocado Toast",
        chineseName: "牛油果吐司",
        description: "Smashed avocado on whole-wheat toast, topped with chili flakes.",
        calories: 290,
        protein: 10,
        carbs: 30,
        fat: 15,
        price: 25,
        rating: 4.7,
        imageUrl: "https://picsum.photos/seed/avotoast/400/300",
        taste_tags: ["清淡", "健康"],
        reviews: [],
      },
    ],
  },
];

const processRestaurants = (restaurants: typeof rawRestaurantsData): Restaurant[] => {
  let reviewIdCounter = 1;
  return restaurants.map(restaurant => ({
    ...restaurant,
    menu: restaurant.menu.map(dish => {
      const reviewsWithIds = dish.reviews.map(review => ({ ...review, id: reviewIdCounter++ }));
      const totalRating = reviewsWithIds.reduce((acc, review) => acc + review.rating, 0);
      const averageRating = reviewsWithIds.length > 0 ? totalRating / reviewsWithIds.length : (dish.rating || 0);
      
      return {
        ...dish,
        rating: parseFloat(averageRating.toFixed(1)),
        reviews: reviewsWithIds,
      };
    }),
  }));
};

export const mockRestaurants: Restaurant[] = processRestaurants(rawRestaurantsData);

export const mockUserProfile: UserProfile = {
    name: "Alex",
    gender: "male",
    age: 21,
    height: 175,
    weight: 65,
    activityLevel: "light",
    goal: "fat_loss",
    tastePreferences: ["清淡", "微辣"],
};

export const allTasteTags = ["清淡", "重口", "甜食", "辣", "微辣", "素食", "无辣", "低油", "家常", "酸甜", "高蛋白", "高热量", "健康"];
