"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ChevronLeft,
  ChevronRight,
  User,
  Target,
  AlertTriangle,
  Utensils,
  DollarSign,
  ShoppingCart,
  Heart,
  Plus,
  Info,
  Star,
  Calendar,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

// This is the enhanced version of our original meal planner
// Now integrated as part of the larger Clutchin platform

// Types (same as before)
interface UserProfile {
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

interface Meal {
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

// Navigation Component
function Navigation() {
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-green-600">
            Clutchin
          </Link>
          <div className="hidden md:flex space-x-6">
            <Link href="/menu" className="text-gray-700 hover:text-green-600">
              Menu
            </Link>
            <Link href="/meal-planner" className="text-green-600 font-medium">
              Meal Planner
            </Link>
            <Link href="/subscriptions" className="text-gray-700 hover:text-green-600">
              Subscriptions
            </Link>
            <Link href="/offers" className="text-gray-700 hover:text-green-600">
              Offers
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/cart">
              <Button variant="outline" size="sm">
                Cart (0)
              </Button>
            </Link>
            <Link href="/login">
              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

// Onboarding Flow Component (same as before but with navigation)
function OnboardingFlow({ onComplete }: { onComplete: (profile: UserProfile) => void }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    healthGoals: [],
    dietaryRestrictions: [],
    allergies: [],
    cuisinePreferences: [],
  })

  const steps = [
    { title: "Personal Info", icon: User },
    { title: "Health Goals", icon: Target },
    { title: "Allergies & Restrictions", icon: AlertTriangle },
    { title: "Food Preferences", icon: Utensils },
    { title: "Plan & Budget", icon: DollarSign },
  ]

  const healthGoalOptions = [
    "Weight Loss",
    "Weight Gain",
    "Muscle Building",
    "Heart Health",
    "Diabetes Management",
    "General Wellness",
    "Energy Boost",
    "Better Sleep",
  ]

  const dietaryRestrictionOptions = [
    "Vegetarian",
    "Vegan",
    "Keto",
    "Paleo",
    "Low Carb",
    "Low Fat",
    "Gluten-Free",
    "Dairy-Free",
    "Mediterranean",
    "Intermittent Fasting",
  ]

  const allergenOptions = [
    "Nuts",
    "Peanuts",
    "Dairy",
    "Eggs",
    "Fish",
    "Shellfish",
    "Soy",
    "Gluten",
    "Sesame",
    "Sulfites",
  ]

  const cuisineOptions = [
    "Indian",
    "Italian",
    "Chinese",
    "Mexican",
    "Thai",
    "Japanese",
    "Mediterranean",
    "American",
    "Korean",
    "Vietnamese",
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete(profile as UserProfile)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }))
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return profile.name && profile.age && profile.gender && profile.activityLevel
      case 1:
        return profile.healthGoals && profile.healthGoals.length > 0
      case 2:
        return true // Optional step
      case 3:
        return profile.cuisinePreferences && profile.cuisinePreferences.length > 0
      case 4:
        return profile.budget && profile.mealsPerWeek
      default:
        return false
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profile.name || ""}
                onChange={(e) => updateProfile({ name: e.target.value })}
                placeholder="Enter your full name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                value={profile.age || ""}
                onChange={(e) => updateProfile({ age: Number.parseInt(e.target.value) })}
                placeholder="Enter your age"
                min="18"
                max="100"
              />
            </div>
            <div className="space-y-3">
              <Label>Gender</Label>
              <RadioGroup value={profile.gender} onValueChange={(value) => updateProfile({ gender: value as any })}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male">Male</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female">Female</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="other" id="other" />
                  <Label htmlFor="other">Other</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-3">
              <Label>Activity Level</Label>
              <RadioGroup
                value={profile.activityLevel}
                onValueChange={(value) => updateProfile({ activityLevel: value as any })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="sedentary" id="sedentary" />
                  <Label htmlFor="sedentary">Sedentary (little to no exercise)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="light" id="light" />
                  <Label htmlFor="light">Light (1-3 days/week)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="moderate" id="moderate" />
                  <Label htmlFor="moderate">Moderate (3-5 days/week)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="active" id="active" />
                  <Label htmlFor="active">Active (6-7 days/week)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="very-active" id="very-active" />
                  <Label htmlFor="very-active">Very Active (2x/day or intense)</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        )

      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-3">
              <Label>What are your health goals? (Select all that apply)</Label>
              <div className="grid grid-cols-2 gap-3">
                {healthGoalOptions.map((goal) => (
                  <div key={goal} className="flex items-center space-x-2">
                    <Checkbox
                      id={goal}
                      checked={profile.healthGoals?.includes(goal)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          updateProfile({ healthGoals: [...(profile.healthGoals || []), goal] })
                        } else {
                          updateProfile({ healthGoals: profile.healthGoals?.filter((g) => g !== goal) })
                        }
                      }}
                    />
                    <Label htmlFor={goal} className="text-sm">
                      {goal}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label>Dietary Restrictions (Optional)</Label>
              <div className="grid grid-cols-2 gap-3">
                {dietaryRestrictionOptions.map((restriction) => (
                  <div key={restriction} className="flex items-center space-x-2">
                    <Checkbox
                      id={restriction}
                      checked={profile.dietaryRestrictions?.includes(restriction)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          updateProfile({ dietaryRestrictions: [...(profile.dietaryRestrictions || []), restriction] })
                        } else {
                          updateProfile({
                            dietaryRestrictions: profile.dietaryRestrictions?.filter((r) => r !== restriction),
                          })
                        }
                      }}
                    />
                    <Label htmlFor={restriction} className="text-sm">
                      {restriction}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <Label>Food Allergies (Important for your safety)</Label>
              <div className="grid grid-cols-2 gap-3">
                {allergenOptions.map((allergen) => (
                  <div key={allergen} className="flex items-center space-x-2">
                    <Checkbox
                      id={allergen}
                      checked={profile.allergies?.includes(allergen)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          updateProfile({ allergies: [...(profile.allergies || []), allergen] })
                        } else {
                          updateProfile({ allergies: profile.allergies?.filter((a) => a !== allergen) })
                        }
                      }}
                    />
                    <Label htmlFor={allergen} className="text-sm font-medium text-red-700">
                      {allergen}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <div className="space-y-3">
              <Label>Cuisine Preferences (Select your favorites)</Label>
              <div className="grid grid-cols-2 gap-3">
                {cuisineOptions.map((cuisine) => (
                  <div key={cuisine} className="flex items-center space-x-2">
                    <Checkbox
                      id={cuisine}
                      checked={profile.cuisinePreferences?.includes(cuisine)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          updateProfile({ cuisinePreferences: [...(profile.cuisinePreferences || []), cuisine] })
                        } else {
                          updateProfile({
                            cuisinePreferences: profile.cuisinePreferences?.filter((c) => c !== cuisine),
                          })
                        }
                      }}
                    />
                    <Label htmlFor={cuisine} className="text-sm">
                      {cuisine}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label>Budget Range</Label>
              <RadioGroup value={profile.budget} onValueChange={(value) => updateProfile({ budget: value as any })}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="budget" id="budget" />
                  <Label htmlFor="budget">Budget ($8-12 per meal)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="standard" id="standard" />
                  <Label htmlFor="standard">Standard ($12-18 per meal)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="premium" id="premium" />
                  <Label htmlFor="premium">Premium ($18-25 per meal)</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-3">
              <Label htmlFor="meals">Meals per week</Label>
              <Select
                value={profile.mealsPerWeek?.toString()}
                onValueChange={(value) => updateProfile({ mealsPerWeek: Number.parseInt(value) })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select meals per week" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 meals/week</SelectItem>
                  <SelectItem value="5">5 meals/week</SelectItem>
                  <SelectItem value="7">7 meals/week</SelectItem>
                  <SelectItem value="10">10 meals/week</SelectItem>
                  <SelectItem value="14">14 meals/week</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-bold text-green-700">Clutchin Meal Planner</CardTitle>
              <CardDescription>Let's create your personalized meal plan</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              {React.createElement(steps[currentStep].icon, { className: "h-6 w-6 text-green-600" })}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>
                Step {currentStep + 1} of {steps.length}
              </span>
              <span>{steps[currentStep].title}</span>
            </div>
            <Progress value={((currentStep + 1) / steps.length) * 100} className="h-2" />
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {renderStep()}

          <div className="flex justify-between pt-6">
            <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 0}>
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>

            <Button onClick={handleNext} disabled={!isStepValid()} className="bg-green-600 hover:bg-green-700">
              {currentStep === steps.length - 1 ? "Create My Plan" : "Next"}
              {currentStep !== steps.length - 1 && <ChevronRight className="h-4 w-4 ml-2" />}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Enhanced Dashboard with Weekly Planning
function MealPlannerDashboard({ user, onEditProfile }: { user: UserProfile; onEditProfile: () => void }) {
  const [cart, setCart] = useState<Meal[]>([])
  const [favorites, setFavorites] = useState<string[]>([])
  const [weeklyPlan, setWeeklyPlan] = useState<{ [key: string]: Meal[] }>({})
  const [currentWeek, setCurrentWeek] = useState(0)

  // Sample meals data (same as before)
  const sampleMeals: Meal[] = [
    {
      id: "1",
      name: "Grilled Chicken Power Bowl",
      description: "High-protein bowl with quinoa, roasted vegetables, and lean chicken breast",
      image: "/placeholder.svg?height=200&width=300",
      cuisine: "American",
      calories: 450,
      protein: 35,
      carbs: 40,
      fat: 12,
      fiber: 8,
      price: 14.99,
      ingredients: ["Chicken breast", "Quinoa", "Broccoli", "Sweet potato", "Olive oil"],
      allergens: [],
      dietaryTags: ["High Protein", "Gluten-Free"],
    },
    {
      id: "2",
      name: "Mediterranean Salmon",
      description: "Omega-3 rich salmon with Mediterranean herbs and roasted vegetables",
      image: "/placeholder.svg?height=200&width=300",
      cuisine: "Mediterranean",
      calories: 520,
      protein: 42,
      carbs: 25,
      fat: 28,
      fiber: 6,
      price: 18.99,
      ingredients: ["Salmon", "Olive oil", "Lemon", "Herbs", "Zucchini", "Tomatoes"],
      allergens: ["Fish"],
      dietaryTags: ["Heart Healthy", "Omega-3 Rich"],
    },
    {
      id: "3",
      name: "Vegan Buddha Bowl",
      description: "Plant-based protein bowl with chickpeas, tahini dressing, and fresh vegetables",
      image: "/placeholder.svg?height=200&width=300",
      cuisine: "Mediterranean",
      calories: 380,
      protein: 18,
      carbs: 45,
      fat: 16,
      fiber: 12,
      price: 12.99,
      ingredients: ["Chickpeas", "Quinoa", "Kale", "Avocado", "Tahini", "Carrots"],
      allergens: ["Sesame"],
      dietaryTags: ["Vegan", "High Fiber", "Plant-Based"],
    },
    {
      id: "4",
      name: "Keto Beef Stir-Fry",
      description: "Low-carb beef stir-fry with cauliflower rice and healthy fats",
      image: "/placeholder.svg?height=200&width=300",
      cuisine: "Asian",
      calories: 420,
      protein: 32,
      carbs: 8,
      fat: 28,
      fiber: 4,
      price: 16.99,
      ingredients: ["Beef strips", "Cauliflower rice", "Bell peppers", "Coconut oil", "Soy sauce"],
      allergens: ["Soy"],
      dietaryTags: ["Keto", "Low Carb", "High Fat"],
    },
    {
      id: "5",
      name: "Indian Lentil Curry",
      description: "Protein-rich lentil curry with aromatic spices and brown rice",
      image: "/placeholder.svg?height=200&width=300",
      cuisine: "Indian",
      calories: 390,
      protein: 22,
      carbs: 58,
      fat: 8,
      fiber: 15,
      price: 11.99,
      ingredients: ["Red lentils", "Brown rice", "Turmeric", "Ginger", "Coconut milk", "Spinach"],
      allergens: [],
      dietaryTags: ["Vegetarian", "High Fiber", "Anti-Inflammatory"],
    },
  ]

  // Generate personalized recommendations
  const getPersonalizedMeals = () => {
    const safeMeals = sampleMeals.filter(
      (meal) => !meal.allergens.some((allergen) => user.allergies.includes(allergen)),
    )

    return safeMeals
      .map((meal) => {
        let score = 0
        const reasons: string[] = []

        // Scoring logic (same as before)
        if (user.dietaryRestrictions.includes("Vegetarian") && meal.dietaryTags.includes("Vegetarian")) {
          score += 20
          reasons.push("Matches vegetarian diet")
        }
        if (user.dietaryRestrictions.includes("Vegan") && meal.dietaryTags.includes("Vegan")) {
          score += 20
          reasons.push("Matches vegan diet")
        }
        if (user.dietaryRestrictions.includes("Keto") && meal.dietaryTags.includes("Keto")) {
          score += 25
          reasons.push("Perfect for keto diet")
        }
        if (user.healthGoals.includes("Weight Loss") && meal.calories < 450) {
          score += 15
          reasons.push("Low calorie for weight loss")
        }
        if (user.healthGoals.includes("Muscle Building") && meal.protein > 30) {
          score += 20
          reasons.push("High protein for muscle building")
        }
        if (user.healthGoals.includes("Heart Health") && meal.dietaryTags.includes("Heart Healthy")) {
          score += 18
          reasons.push("Supports heart health")
        }
        if (user.cuisinePreferences.includes(meal.cuisine)) {
          score += 15
          reasons.push(`Matches your ${meal.cuisine} preference`)
        }

        const budgetRanges = { budget: [8, 12], standard: [12, 18], premium: [18, 25] }
        const [min, max] = budgetRanges[user.budget]
        if (meal.price >= min && meal.price <= max) {
          score += 10
          reasons.push("Within your budget range")
        }

        score += 10
        reasons.push("Safe for your allergies")

        return {
          ...meal,
          matchPercentage: Math.min(100, score),
          matchReasons: reasons,
        }
      })
      .sort((a, b) => b.matchPercentage! - a.matchPercentage!)
  }

  const personalizedMeals = getPersonalizedMeals()
  const cartTotal = cart.reduce((sum, meal) => sum + meal.price, 0)

  const addToCart = (meal: Meal) => {
    setCart((prev) => [...prev, meal])
  }

  const removeFromCart = (mealId: string) => {
    setCart((prev) => prev.filter((meal) => meal.id !== mealId))
  }

  const toggleFavorite = (mealId: string) => {
    setFavorites((prev) => (prev.includes(mealId) ? prev.filter((id) => id !== mealId) : [...prev, mealId]))
  }

  const addToWeeklyPlan = (day: string, meal: Meal) => {
    setWeeklyPlan((prev) => ({
      ...prev,
      [day]: [...(prev[day] || []), meal],
    }))
  }

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
          <p className="text-gray-600">Your personalized meal plan is ready</p>
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={onEditProfile}>
            <User className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
          <Button variant="outline" size="sm" className="relative">
            <Heart className="h-4 w-4 mr-2" />
            Favorites
            {favorites.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {favorites.length}
              </Badge>
            )}
          </Button>
          <Button size="sm" className="relative bg-green-600 hover:bg-green-700">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Cart
            {cart.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {cart.length}
              </Badge>
            )}
          </Button>
        </div>
      </div>

      {/* Cart Summary */}
      {cart.length > 0 && (
        <Card className="mb-6 border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="text-lg text-green-800">Your Cart</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {cart.map((meal, index) => (
                <div key={`${meal.id}-${index}`} className="flex justify-between items-center">
                  <span className="text-sm">{meal.name}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">${meal.price}</span>
                    <Button size="sm" variant="ghost" onClick={() => removeFromCart(meal.id)} className="h-6 w-6 p-0">
                      ×
                    </Button>
                  </div>
                </div>
              ))}
              <div className="border-t pt-2 flex justify-between items-center font-medium">
                <span>Total: ${cartTotal.toFixed(2)}</span>
                <Link href="/checkout">
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    Checkout
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="recommendations" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          <TabsTrigger value="weekly-plan">Weekly Plan</TabsTrigger>
          <TabsTrigger value="nutrition">Nutrition Tracking</TabsTrigger>
        </TabsList>

        <TabsContent value="recommendations">
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Personalized Recommendations</h2>
              <p className="text-gray-600">Based on your health goals, dietary preferences, and restrictions</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {personalizedMeals.map((meal) => (
                <Card key={meal.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <Image
                      src={meal.image || "/placeholder.svg"}
                      alt={meal.name}
                      width={300}
                      height={200}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-2 left-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {meal.matchPercentage}% Match
                      </Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 right-2 h-8 w-8 p-0 bg-white/80 hover:bg-white"
                      onClick={() => toggleFavorite(meal.id)}
                    >
                      <Heart
                        className={`h-4 w-4 ${favorites.includes(meal.id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                      />
                    </Button>
                  </div>

                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{meal.name}</CardTitle>
                      <Badge variant="outline">{meal.cuisine}</Badge>
                    </div>
                    <CardDescription className="text-sm">{meal.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Nutritional Info */}
                    <div className="grid grid-cols-4 gap-2 text-xs">
                      <div className="text-center">
                        <div className="font-medium">{meal.calories}</div>
                        <div className="text-gray-500">Cal</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{meal.protein}g</div>
                        <div className="text-gray-500">Protein</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{meal.carbs}g</div>
                        <div className="text-gray-500">Carbs</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{meal.fiber}g</div>
                        <div className="text-gray-500">Fiber</div>
                      </div>
                    </div>

                    {/* Dietary Tags */}
                    <div className="flex flex-wrap gap-1">
                      {meal.dietaryTags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Match Reasons */}
                    {meal.matchReasons && meal.matchReasons.length > 0 && (
                      <div className="space-y-1">
                        <div className="flex items-center text-xs text-gray-600">
                          <Info className="h-3 w-3 mr-1" />
                          Why this matches you:
                        </div>
                        <ul className="text-xs text-gray-600 space-y-0.5">
                          {meal.matchReasons.slice(0, 2).map((reason, index) => (
                            <li key={index} className="flex items-center">
                              <Star className="h-2 w-2 mr-1 fill-green-500 text-green-500" />
                              {reason}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Price and Actions */}
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-lg font-bold text-green-600">${meal.price}</span>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" onClick={() => addToCart(meal)}>
                          <Plus className="h-4 w-4 mr-1" />
                          Cart
                        </Button>
                        <Link href={`/meal/${meal.id}`}>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            View
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="weekly-plan">
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Weekly Meal Plan</h2>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  This Week
                </Button>
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  Generate Plan
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
              {daysOfWeek.map((day) => (
                <Card key={day} className="min-h-[300px]">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">{day}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {weeklyPlan[day]?.map((meal, index) => (
                      <div key={index} className="p-2 bg-gray-50 rounded text-xs">
                        <div className="font-medium">{meal.name}</div>
                        <div className="text-gray-500">${meal.price}</div>
                      </div>
                    )) || (
                      <div className="text-center text-gray-400 py-8">
                        <Plus className="h-8 w-8 mx-auto mb-2" />
                        <p className="text-xs">Add meals</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="nutrition">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Nutrition Tracking</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Daily Goals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Calories</span>
                        <span>1,200 / 2,000</span>
                      </div>
                      <Progress value={60} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Protein</span>
                        <span>45g / 150g</span>
                      </div>
                      <Progress value={30} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Carbs</span>
                        <span>80g / 200g</span>
                      </div>
                      <Progress value={40} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Weekly Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Meals planned:</span>
                      <span className="font-medium">{user.mealsPerWeek}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Avg calories/meal:</span>
                      <span className="font-medium">420</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Budget used:</span>
                      <span className="font-medium">$89 / $120</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Health Goals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {user.healthGoals.slice(0, 3).map((goal) => (
                      <div key={goal} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        {goal}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Main Meal Planner Page Component
export default function MealPlannerPage() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [currentStep, setCurrentStep] = useState<"onboarding" | "dashboard">("onboarding")

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUser(profile)
    setCurrentStep("dashboard")
  }

  const handleBackToOnboarding = () => {
    setCurrentStep("onboarding")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {currentStep === "onboarding" ? (
        <div className="bg-gradient-to-br from-green-50 to-blue-50 py-8">
          <OnboardingFlow onComplete={handleOnboardingComplete} />
        </div>
      ) : (
        <MealPlannerDashboard user={user!} onEditProfile={handleBackToOnboarding} />
      )}
    </div>
  )
}
