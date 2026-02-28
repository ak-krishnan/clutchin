import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { kitchenId: string } }) {
  const kitchenId = params.kitchenId

  // Simulate fetching meals for a specific kitchen
  // In real implementation, this would query PostgreSQL with WHERE kitchen_id = $1
  const meals = [
    {
      id: "1",
      kitchen_id: kitchenId,
      name: "Grilled Chicken Bowl",
      description: "High-protein bowl with quinoa and roasted vegetables",
      price: 14.99,
      category: "Bowls",
      image_url: "/placeholder.svg?height=200&width=300",
      is_available: true,
      preparation_time: 25,
      ingredients: ["Chicken breast", "Quinoa", "Broccoli", "Sweet potato", "Olive oil"],
      allergens: [],
      nutritional_info: { calories: 450, protein: 35, carbs: 40, fat: 12, fiber: 8 },
      tags: ["High Protein", "Gluten-Free"],
      is_veg: false,
      is_spicy: false,
      created_at: "2024-01-15T10:00:00Z",
      updated_at: "2024-01-15T10:00:00Z",
    },
  ]

  return NextResponse.json(meals)
}

export async function POST(request: NextRequest, { params }: { params: { kitchenId: string } }) {
  const kitchenId = params.kitchenId
  const mealData = await request.json()

  // In real implementation, this would insert into PostgreSQL
  const newMeal = {
    id: Date.now().toString(),
    kitchen_id: kitchenId,
    ...mealData,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  return NextResponse.json(newMeal, { status: 201 })
}
