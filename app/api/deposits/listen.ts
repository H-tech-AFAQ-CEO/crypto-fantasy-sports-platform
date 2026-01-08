import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/db"
import { addBalance } from "@/lib/db-helper"

// This endpoint receives webhooks from Alchemy for deposit events
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Verify webhook signature (implement based on Alchemy docs)
    const signature = request.headers.get("x-alchemy-signature")
    if (!signature) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Process deposit events
    const { event } = body

    if (event?.activity?.[0]) {
      const activity = event.activity[0]

      // Extract transfer details
      const from = activity.from
      const to = activity.to
      const amount = activity.rawContract?.value || "0"
      const hash = activity.hash

      const treasuryAddress = process.env.NEXT_PUBLIC_TREASURY_ADDRESS?.toLowerCase()

      // Only process transfers to treasury wallet
      if (to?.toLowerCase() === treasuryAddress) {
        const db = getDatabase()
        // Find user by sender wallet
        const user = db.prepare("SELECT id FROM users WHERE wallet_address = ?").get(from?.toLowerCase()) as { id: string } | undefined

        if (user) {
          // Convert amount (18 decimals for native, 6 for USDC)
          const depositAmount = Number(BigInt(amount) / BigInt(10 ** 6)) // Assume USDC (6 decimals)

          // Update user balance
          addBalance(user.id, depositAmount)

          // Log deposit for auditing
          console.log(`Deposit recorded: ${from} → ${depositAmount} USDC (tx: ${hash})`)
        }
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Webhook error:", error)
    return NextResponse.json({ error: "Failed to process webhook" }, { status: 500 })
  }
}
