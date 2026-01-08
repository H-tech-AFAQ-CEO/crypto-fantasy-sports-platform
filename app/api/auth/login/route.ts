import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/db"
import { generateId, generateReferralCode } from "@/lib/db-helper"

export async function POST(request: NextRequest) {
  try {
    const { walletAddress } = await request.json()

    if (!walletAddress) {
      return NextResponse.json({ error: "Wallet address required" }, { status: 400 })
    }

    const db = getDatabase()
    const normalizedAddress = walletAddress.toLowerCase()

    // Check if user exists
    let user = db.prepare("SELECT * FROM users WHERE wallet_address = ?").get(normalizedAddress) as any

    // Create user if doesn't exist
    if (!user) {
      const userId = generateId()
      const referralCode = generateReferralCode()

      db.prepare(
        "INSERT INTO users (id, wallet_address, referral_code, created_at, updated_at) VALUES (?, ?, ?, datetime('now'), datetime('now'))"
      ).run(userId, normalizedAddress, referralCode)

      user = db.prepare("SELECT * FROM users WHERE id = ?").get(userId) as any
    }

    return NextResponse.json({ user })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "Failed to login" }, { status: 500 })
  }
}
