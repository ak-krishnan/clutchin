import { NextResponse } from "next/server"
import { generateOTP } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { phone } = body

    if (!phone) {
      return NextResponse.json({ error: "Phone number is required" }, { status: 400 })
    }

    // Basic phone number validation
    const phoneRegex = /^\+?[\d\s\-$$$$]{10,}$/
    if (!phoneRegex.test(phone)) {
      return NextResponse.json({ error: "Invalid phone number format" }, { status: 400 })
    }

    const result = await generateOTP(phone)

    return NextResponse.json(result)
  } catch (error: any) {
    console.error("OTP generation error:", error)
    return NextResponse.json(
      {
        error: error.message || "Failed to generate OTP",
      },
      { status: 500 },
    )
  }
}
