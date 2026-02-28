import { type NextRequest, NextResponse } from "next/server"
import { getMeals } from "@/lib/db"

// This would connect to your actual PostgreSQL database
// For now, we'll simulate the API responses

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  // Extract filter parameters
  const cuisine = searchParams.get("cuisine")
  const category = searchParams.get("category")
  const dietary = searchParams.get("dietary")?.split(",")
  const isVeg = searchParams.get("isVeg") === "true"
  const isAvailable = searchParams.get("isAvailable") !== "false" // default to true

  try {
    const meals = await getMeals()

    // Apply filters
    const filteredMeals = meals.filter((meal) => {
      if (!isAvailable && !meal.is_available) return false
      if (isVeg && !meal.is_veg) return false
      if (cuisine && !meal.tags.some((tag) => tag.toLowerCase().includes(cuisine.toLowerCase()))) return false
      if (category && meal.category !== category) return false
      if (dietary && !dietary.some((diet) => meal.tags.includes(diet))) return false

      return true
    })

    return NextResponse.json(filteredMeals)
  } catch (error: any) {
    console.error("Meals error:", error)
    return NextResponse.json({ error: error.message || "Failed to get meals" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const mealData = await request.json()

  // In real implementation, this would insert into PostgreSQL
  const newMeal = {
    id: Date.now().toString(),
    ...mealData,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  return NextResponse.json(newMeal, { status: 201 })
}
