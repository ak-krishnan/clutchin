import { NextResponse } from "next/server"
import { createUser } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, password, role } = body

    // Validation
    if (!name || !password || !role) {
      return NextResponse.json({ error: "Name, password, and role are required" }, { status: 400 })
    }

    if (!email && !phone) {
      return NextResponse.json({ error: "Either email or phone is required" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters long" }, { status: 400 })
    }

    const validRoles = ["customer", "kitchen", "delivery", "admin"]
    if (!validRoles.includes(role)) {
      return NextResponse.json({ error: "Invalid role specified" }, { status: 400 })
    }

    const user = await createUser({
      name,
      email: email || undefined,
      phone: phone || undefined,
      password,
      role,
    })

    return NextResponse.json({
      success: true,
      user,
      message: "User registered successfully",
    })
  } catch (error: any) {
    console.error("Registration error:", error)

    // Handle specific error cases
    if (error.message.includes("already exists")) {
      return NextResponse.json({ error: error.message }, { status: 409 })
    }

    return NextResponse.json(
      {
        error: error.message || "Failed to register user",
        details: process.env.NODE_ENV === "development" ? error.stack : undefined,
      },
      { status: 500 },
    )
  }
}
