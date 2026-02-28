import { NextResponse } from "next/server"
import { getDeliveryPartnerOrders, assignDeliveryPartner, updateDeliveryStatus } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const partnerId = url.searchParams.get("partnerId")

    if (!partnerId) {
      return NextResponse.json({ error: "Partner ID is required" }, { status: 400 })
    }

    const orders = await getDeliveryPartnerOrders(Number.parseInt(partnerId))

    return NextResponse.json(orders)
  } catch (error: any) {
    console.error("Delivery partner orders error:", error)
    return NextResponse.json({ error: error.message || "Failed to get delivery partner orders" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { orderId, partnerId } = body

    if (!orderId || !partnerId) {
      return NextResponse.json({ error: "Order ID and partner ID are required" }, { status: 400 })
    }

    const order = await assignDeliveryPartner(orderId, partnerId)

    return NextResponse.json(order)
  } catch (error: any) {
    console.error("Assign delivery partner error:", error)
    return NextResponse.json({ error: error.message || "Failed to assign delivery partner" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { orderId, status } = body

    if (!orderId || !status) {
      return NextResponse.json({ error: "Order ID and status are required" }, { status: 400 })
    }

    const order = await updateDeliveryStatus(orderId, status)

    return NextResponse.json(order)
  } catch (error: any) {
    console.error("Update delivery status error:", error)
    return NextResponse.json({ error: error.message || "Failed to update delivery status" }, { status: 500 })
  }
}
