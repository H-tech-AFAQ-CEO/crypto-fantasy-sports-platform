import { type NextRequest, NextResponse } from "next/server"
import { mockBets } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json(mockBets)
  } catch (error) {
    console.error("Error fetching transparency bets:", error)
    return NextResponse.json({ error: "Failed to fetch bets" }, { status: 500 })
  }
}
