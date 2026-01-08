import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { userAddress, amount } = await request.json()

    if (!userAddress || !amount) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    console.log(`[MOCK] Listening for ${amount} USDC deposit to ${userAddress}`)

    return NextResponse.json({
      success: true,
      message: "Listening for deposit...",
      expectedAmount: amount,
    })
  } catch (error) {
    console.error("Error listening for deposits:", error)
    return NextResponse.json({ error: "Failed to listen for deposit" }, { status: 500 })
  }
}
