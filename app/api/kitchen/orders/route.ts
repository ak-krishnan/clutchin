import { NextResponse } from "next/server"
import { getKitchenOrders, updateOrderStatus } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const kitchenId = url.searchParams.get("kitchenId")

    if (!kitchenId) {
      return NextResponse.json({ error: "Kitchen ID is required" }, { status: 400 })
    }

    const orders = await getKitchenOrders(Number.parseInt(kitchenId))

    return NextResponse.json(orders)
  } catch (error: any) {
    console.error("Kitchen orders error:", error)
    return NextResponse.json({ error: error.message || "Failed to get kitchen orders" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { orderId, status } = body

    if (!orderId || !status) {
      return NextResponse.json({ error: "Order ID and status are required" }, { status: 400 })
    }

    const order = await updateOrderStatus(orderId, status)

    return NextResponse.json(order)
  } catch (error: any) {
    console.error("Update order status error:", error)
    return NextResponse.json({ error: error.message || "Failed to update order status" }, { status: 500 })
  }
}
