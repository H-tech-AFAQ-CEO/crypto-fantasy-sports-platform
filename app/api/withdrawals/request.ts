import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/db"
import { generateId, subtractBalance } from "@/lib/db-helper"

export async function POST(request: NextRequest) {
  try {
    const { userAddress, amount } = await request.json()

    if (!userAddress || !amount || amount < 10) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 })
    }

    const db = getDatabase()
    const user = db.prepare("SELECT id, internal_balance FROM users WHERE wallet_address = ?").get(userAddress.toLowerCase()) as { id: string; internal_balance: number } | undefined

    if (!user || user.internal_balance < amount) {
      return NextResponse.json({ error: "Insufficient balance" }, { status: 400 })
    }

    // Create withdrawal request
    const withdrawalId = generateId()
    db.prepare(
      "INSERT INTO withdrawals (id, user_id, amount, status, requested_at) VALUES (?, ?, ?, 'pending', datetime('now'))"
    ).run(withdrawalId, user.id, amount)

    const withdrawal = db.prepare("SELECT * FROM withdrawals WHERE id = ?").get(withdrawalId) as any

    // Deduct from balance
    subtractBalance(user.id, amount)

    return NextResponse.json(withdrawal)
  } catch (error) {
    console.error("Error creating withdrawal:", error)
    return NextResponse.json({ error: "Failed to create withdrawal" }, { status: 500 })
  }
}
