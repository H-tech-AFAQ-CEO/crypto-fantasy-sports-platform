import { type NextRequest, NextResponse } from "next/server"
import { mockPrizes } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json(mockPrizes)
  } catch (error) {
    console.error("Error fetching transparency prizes:", error)
    return NextResponse.json({ error: "Failed to fetch prizes" }, { status: 500 })
  }
}
