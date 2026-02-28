import { NextResponse } from "next/server"
import { getKitchenMetrics } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const kitchenId = url.searchParams.get("kitchenId")

    if (!kitchenId) {
      return NextResponse.json({ error: "Kitchen ID is required" }, { status: 400 })
    }

    const metrics = await getKitchenMetrics(Number.parseInt(kitchenId))

    return NextResponse.json(metrics)
  } catch (error: any) {
    console.error("Kitchen metrics error:", error)
    return NextResponse.json({ error: error.message || "Failed to get kitchen metrics" }, { status: 500 })
  }
}
