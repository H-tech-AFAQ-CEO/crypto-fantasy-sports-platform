import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Treasury wallet address on Base
    const treasuryAddress = "0x1234567890123456789012345678901234567890"

    const qrCode =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23fff' width='200' height='200'/%3E%3Crect fill='%23000' x='10' y='10' width='30' height='30'/%3E%3Crect fill='%23000' x='160' y='10' width='30' height='30'/%3E%3Crect fill='%23000' x='10' y='160' width='30' height='30'/%3E%3C/svg%3E"

    return NextResponse.json({
      address: treasuryAddress,
      qrCode: qrCode,
    })
  } catch (error) {
    console.error("Error generating QR code:", error)
    return NextResponse.json({ error: "Failed to generate QR code" }, { status: 500 })
  }
}
