import type { UserProfile } from '../types';

const activityFactors = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
};

export const calculateBMR = (profile: UserProfile): number => {
  const { gender, weight, height, age } = profile;
  if (gender === 'male') {
    // Revised Harris-Benedict Equation for men
    return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
  } else {
    // Revised Harris-Benedict Equation for women
    return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
  }
};

export const calculateTDEE = (profile: UserProfile): number => {
  const bmr = calculateBMR(profile);
  const factor = activityFactors[profile.activityLevel];
  return Math.round(bmr * factor);
};
