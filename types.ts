
export interface Review {
  id: number;
  author: string;
  rating: number;
  comment: string;
  createdAt: string; // ISO String
}

export interface Dish {
  id: number;
  name: string;
  chineseName: string;
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  price: number;
  rating: number; // Will now be the average rating
  imageUrl: string;
  reviews: Review[];
  taste_tags: string[];
}

export interface Restaurant {
  id: number;
  name: string;
  chineseName: string;
  cuisine: string;
  rating: number;
  imageUrl: string;
  menu: Dish[];
  open_hours: {
    day: string;
    open: string;
    close: string;
  }[];
}

export interface Submission {
  id: string;
  uploaderRole: "student" | "merchant";
  uploaderName: string;
  imageUrl?: string;
  textDescription?: string;
  aiGeneratedData: Partial<Dish> | null;
  status: "pending" | "approved" | "rejected";
  createdAt: string; // ISO string
}

export interface UserProfile {
  name: string;
  gender: "male" | "female" | "other";
  age: number;
  height: number; // in cm
  weight: number; // in kg
  activityLevel: "sedentary" | "light" | "moderate" | "active";
  goal: "fat_loss" | "maintain" | "muscle_gain";
  tastePreferences: string[];
}

// Fix: Add AiMessage interface for AiAssistant component
export interface AiMessage {
    role: 'user' | 'assistant' | 'loading';
    content: string | Dish[];
    recommendationText?: string;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant' | 'loading';
    content: string | { zh: string; en: string };
}