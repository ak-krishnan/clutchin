import { NextResponse } from "next/server"
import { createOrder } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { customer_id, kitchen_id, total_amount, delivery_address, payment_method, special_instructions, items } =
      body

    if (!customer_id || !kitchen_id || !total_amount || !delivery_address || !payment_method || !items) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const order = await createOrder({
      customer_id,
      kitchen_id,
      total_amount,
      delivery_address,
      payment_method,
      special_instructions,
      items,
    })

    return NextResponse.json(order)
  } catch (error: any) {
    console.error("Create order error:", error)
    return NextResponse.json({ error: error.message || "Failed to create order" }, { status: 500 })
  }
}
