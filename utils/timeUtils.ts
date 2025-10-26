import type { Restaurant } from '../types';

export type RestaurantStatusState = 'open' | 'closed' | 'soon_open';

export interface RestaurantStatus {
    state: RestaurantStatusState;
    message: string;
}

export const getRestaurantStatus = (restaurant: Restaurant): RestaurantStatus => {
    const now = new Date();
    const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const currentTime = now.getHours() * 60 + now.getMinutes(); // Current time in minutes from midnight

    const dayMap: { [key: string]: number[] } = {
        "Mon-Fri": [1, 2, 3, 4, 5],
        "Sat-Sun": [0, 6],
        "Mon-Sun": [0, 1, 2, 3, 4, 5, 6],
    };

    const relevantSlots = restaurant.open_hours.filter(slot => {
        const days = dayMap[slot.day];
        return days && days.includes(currentDay);
    });

    if (relevantSlots.length === 0) {
        return { state: 'closed', message: '今日休业' };
    }

    for (const slot of relevantSlots) {
        const openTime = parseInt(slot.open.split(':')[0]) * 60 + parseInt(slot.open.split(':')[1]);
        const closeTime = parseInt(slot.close.split(':')[0]) * 60 + parseInt(slot.close.split(':')[1]);
        
        if (currentTime >= openTime && currentTime < closeTime) {
            return { state: 'open', message: `营业中至 ${slot.close}` };
        }
        
        if (currentTime < openTime && openTime - currentTime <= 15) {
            return { state: 'soon_open', message: `即将营业 ${slot.open}` };
        }
    }

    return { state: 'closed', message: '已打烊' };
};
