import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/db"
import { getUserActiveBets } from "@/lib/betting"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const address = searchParams.get("address")

    if (!address) {
      return NextResponse.json({ error: "Address required" }, { status: 400 })
    }

    const db = getDatabase()
    const user = db.prepare("SELECT id FROM users WHERE wallet_address = ?").get(address.toLowerCase()) as { id: string } | undefined

    if (!user) {
      return NextResponse.json([], { status: 200 })
    }

    const bets = getUserActiveBets(user.id)
    return NextResponse.json(bets || [])
  } catch (error) {
    console.error("Error fetching active bets:", error)
    return NextResponse.json({ error: "Failed to fetch bets" }, { status: 500 })
  }
}
