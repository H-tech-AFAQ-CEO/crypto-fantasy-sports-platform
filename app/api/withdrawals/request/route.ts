import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { userAddress, amount } = await request.json()

    if (!userAddress || !amount) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (amount < 10) {
      return NextResponse.json({ error: "Minimum withdrawal is $10" }, { status: 400 })
    }

    const withdrawalId = `wd-${Date.now()}`

    return NextResponse.json({
      success: true,
      withdrawalId,
      amount,
      status: "pending",
      message: "Withdrawal request submitted. Admin will process within 24 hours.",
    })
  } catch (error) {
    console.error("Error requesting withdrawal:", error)
    return NextResponse.json({ error: "Failed to request withdrawal" }, { status: 500 })
  }
}
