import { NextResponse } from "next/server"
import { getOrders } from "@/lib/db"

export async function GET() {
  try {
    const orders = await getOrders()

    return NextResponse.json(orders)
  } catch (error: any) {
    console.error("Admin orders error:", error)
    return NextResponse.json({ error: error.message || "Failed to get orders" }, { status: 500 })
  }
}
