export interface UserProfile {
  name: string
  age: number
  gender: "male" | "female" | "other"
  activityLevel: "sedentary" | "light" | "moderate" | "active" | "very-active"
  healthGoals: string[]
  dietaryRestrictions: string[]
  allergies: string[]
  cuisinePreferences: string[]
  budget: "budget" | "standard" | "premium"
  mealsPerWeek: number
}

export interface Meal {
  id: string
  name: string
  description: string
  image: string
  cuisine: string
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber: number
  price: number
  ingredients: string[]
  allergens: string[]
  dietaryTags: string[]
  matchPercentage?: number
  matchReasons?: string[]
}
