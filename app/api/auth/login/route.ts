import { NextResponse } from "next/server"
import { loginWithEmail, verifyOTP } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, phone, password, otp } = body

    // Email login
    if (email && password) {
      const user = await loginWithEmail(email, password)

      if (!user) {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
      }

      return NextResponse.json({
        success: true,
        user,
        message: "Login successful",
      })
    }

    // Phone + OTP login
    if (phone && otp) {
      const result = await verifyOTP(phone, otp)

      if (!result.success) {
        return NextResponse.json({ error: result.message }, { status: 401 })
      }

      if (!result.exists) {
        return NextResponse.json(
          {
            error: "User not found. Please register first.",
            needsRegistration: true,
          },
          { status: 404 },
        )
      }

      return NextResponse.json({
        success: true,
        user: result.user,
        message: "Login successful",
      })
    }

    return NextResponse.json({ error: "Invalid login credentials provided" }, { status: 400 })
  } catch (error: any) {
    console.error("Login error:", error)
    return NextResponse.json(
      {
        error: error.message || "Login failed",
      },
      { status: 500 },
    )
  }
}
