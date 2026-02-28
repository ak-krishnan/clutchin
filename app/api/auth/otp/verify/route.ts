import { NextResponse } from "next/server"
import { verifyOTP } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { phone, otp } = body

    if (!phone || !otp) {
      return NextResponse.json({ error: "Phone number and OTP are required" }, { status: 400 })
    }

    const result = await verifyOTP(phone, otp)

    if (!result.success) {
      return NextResponse.json({ error: result.message }, { status: 401 })
    }

    return NextResponse.json(result)
  } catch (error: any) {
    console.error("OTP verification error:", error)
    return NextResponse.json(
      {
        error: error.message || "Failed to verify OTP",
      },
      { status: 500 },
    )
  }
}
