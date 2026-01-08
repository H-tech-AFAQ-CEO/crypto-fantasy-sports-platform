import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { userAddress, roundId, cartItems } = await request.json()

    if (!userAddress || !roundId || !cartItems) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const createdBets = cartItems.map((item: any, idx: number) => ({
      id: `bet-${Date.now()}-${idx}`,
      user_address: userAddress,
      round_id: roundId,
      picks: item.picks,
      quantity: item.quantity,
      total_cost: item.total_cost,
      status: "active",
      created_at: new Date().toISOString(),
    }))

    return NextResponse.json({ success: true, bets: createdBets })
  } catch (error) {
    console.error("Error creating bets:", error)
    return NextResponse.json({ error: "Failed to create bets" }, { status: 500 })
  }
}
