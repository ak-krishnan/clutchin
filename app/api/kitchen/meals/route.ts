import { NextResponse } from "next/server"
import { getKitchenMeals } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const kitchenId = url.searchParams.get("kitchenId")

    if (!kitchenId) {
      return NextResponse.json({ error: "Kitchen ID is required" }, { status: 400 })
    }

    const meals = await getKitchenMeals(Number.parseInt(kitchenId))

    return NextResponse.json(meals)
  } catch (error: any) {
    console.error("Kitchen meals error:", error)
    return NextResponse.json({ error: error.message || "Failed to get kitchen meals" }, { status: 500 })
  }
}
