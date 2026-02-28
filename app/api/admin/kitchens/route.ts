import { NextResponse } from "next/server"
import { getKitchens } from "@/lib/db"

export async function GET() {
  try {
    const kitchens = await getKitchens()

    return NextResponse.json(kitchens)
  } catch (error: any) {
    console.error("Admin kitchens error:", error)
    return NextResponse.json({ error: error.message || "Failed to get kitchens" }, { status: 500 })
  }
}
