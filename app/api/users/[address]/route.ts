import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/db"

export async function GET(request: NextRequest, { params }: { params: { address: string } }) {
  try {
    const { address } = params

    const db = getDatabase()
    const user = db.prepare(
      "SELECT id, wallet_address, internal_balance, lifetime_wagered, lifetime_won, total_score, year_score, referral_code FROM users WHERE wallet_address = ?"
    ).get(address.toLowerCase()) as any

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json(user)
  } catch (error) {
    console.error("Error fetching user:", error)
    return NextResponse.json({ error: "Failed to fetch user" }, { status: 500 })
  }
}
