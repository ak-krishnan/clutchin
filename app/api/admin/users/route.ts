import { NextResponse } from "next/server"
import { getUsers } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const role = url.searchParams.get("role")

    const users = await getUsers(role || undefined)

    return NextResponse.json(users)
  } catch (error: any) {
    console.error("Admin users error:", error)
    return NextResponse.json({ error: error.message || "Failed to get users" }, { status: 500 })
  }
}
