"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { UserProfile, Meal } from "@/types/user"
import { Heart, Plus, Info, Star } from "lucide-react"
import Image from "next/image"

interface MealRecommendationsProps {
  user: UserProfile
  onAddToCart: (meal: Meal) => void
  onToggleFavorite: (mealId: string) => void
  favorites: string[]
}

export function MealRecommendations({ user, onAddToCart, onToggleFavorite, favorites }: MealRecommendationsProps) {
  const [meals, setMeals] = useState<Meal[]>([])
  const [loading, setLoading] = useState(true)

  // Generate personalized meal recommendations based on user profile
  useEffect(() => {
    const generateRecommendations = () => {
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

      // Filter meals based on user allergies
      const safeMeals = sampleMeals.filter(
        (meal) => !meal.allergens.some((allergen) => user.allergies.includes(allergen)),
      )

      // Calculate match percentage and reasons
      const mealsWithScores = safeMeals.map((meal) => {
        let score = 0
        const reasons: string[] = []

        // Check dietary restrictions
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

        // Check health goals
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

        // Check cuisine preferences
        if (user.cuisinePreferences.includes(meal.cuisine)) {
          score += 15
          reasons.push(`Matches your ${meal.cuisine} preference`)
        }

        // Check budget
        const budgetRanges = {
          budget: [8, 12],
          standard: [12, 18],
          premium: [18, 25],
        }
        const [min, max] = budgetRanges[user.budget]
        if (meal.price >= min && meal.price <= max) {
          score += 10
          reasons.push("Within your budget range")
        }

        // Base score for safe meals (no allergens)
        score += 10
        reasons.push("Safe for your allergies")

        return {
          ...meal,
          matchPercentage: Math.min(100, score),
          matchReasons: reasons,
        }
      })

      // Sort by match percentage
      const sortedMeals = mealsWithScores.sort((a, b) => b.matchPercentage! - a.matchPercentage!)

      setMeals(sortedMeals)
      setLoading(false)
    }

    generateRecommendations()
  }, [user])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <div className="h-48 bg-gray-200 rounded-t-lg"></div>
            <CardContent className="p-4">
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded mb-4"></div>
              <div className="h-8 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Personalized Recommendations</h2>
        <p className="text-gray-600">Based on your health goals, dietary preferences, and restrictions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {meals.map((meal) => (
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
                onClick={() => onToggleFavorite(meal.id)}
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

              {/* Price and Add to Cart */}
              <div className="flex justify-between items-center pt-2">
                <span className="text-lg font-bold text-green-600">${meal.price}</span>
                <Button size="sm" onClick={() => onAddToCart(meal)} className="bg-green-600 hover:bg-green-700">
                  <Plus className="h-4 w-4 mr-1" />
                  Add to Cart
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
