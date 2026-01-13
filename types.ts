
export interface UserProfile {
  age: string;
  gender: 'male' | 'female' | 'other';
  weight: string;
  height: string;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
  goal: 'weight-loss' | 'muscle-gain' | 'maintenance' | 'health';
  dietaryRestrictions: string[];
  dislikedFoods: string;
  mealFrequency: '3' | '4' | '5';
  hasMedicalConditions: boolean;
  medicalConditions: string[];
}

export interface Meal {
  type: string;
  name: string;
  description: string;
  calories: number;
  macros: {
    protein: number;
    fat: number;
    carbs: number;
  };
}

export interface DailyMenu {
  day: number;
  meals: Meal[];
}

export interface KetoResponse {
  menu: DailyMenu[];
  shoppingList: string[];
  recommendations: string[];
}

export enum QuizStep {
  INTRO = 0,
  MEDICAL = 1,
  PROFILE = 2,
  GOALS = 3,
  PREFERENCES = 4,
  RESTRICTIONS = 5,
  GENERATING = 6,
  RESULT = 7
}
