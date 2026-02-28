import { NextResponse } from "next/server"
import { getAdminDashboardMetrics } from "@/lib/db"

export async function GET() {
  try {
    const metrics = await getAdminDashboardMetrics()

    return NextResponse.json(metrics)
  } catch (error: any) {
    console.error("Admin metrics error:", error)
    return NextResponse.json({ error: error.message || "Failed to get admin metrics" }, { status: 500 })
  }
}
