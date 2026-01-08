import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/db"
import { generateId, subtractBalance, addLifetimeWagered } from "@/lib/db-helper"

export async function POST(request: NextRequest) {
  try {
    const { userId, roundId, cartItems } = await request.json()

    if (!userId || !roundId || !cartItems?.length) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const db = getDatabase()
    const bets = []
    let totalSpent = 0

    // Create bets
    for (const item of cartItems) {
      const betId = generateId()
      const picksJson = JSON.stringify(item.picks)

      db.prepare(
        "INSERT INTO bets (id, user_id, round_id, ticket_count, picks, total_cost, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 'active', datetime('now'), datetime('now'))"
      ).run(betId, userId, roundId, item.quantity, picksJson, item.total_cost)

      const bet = db.prepare("SELECT * FROM bets WHERE id = ?").get(betId) as any
      if (bet) {
        bet.picks = JSON.parse(bet.picks)
        bets.push(bet)
      }
      totalSpent += item.total_cost
    }

    // Update user balance and stats
    subtractBalance(userId, totalSpent)
    addLifetimeWagered(userId, totalSpent)

    return NextResponse.json({ bets, totalSpent })
  } catch (error) {
    console.error("Error creating bets:", error)
    return NextResponse.json({ error: "Failed to create bets" }, { status: 500 })
  }
}
