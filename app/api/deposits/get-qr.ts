import { NextResponse } from "next/server"
import QRCode from "qrcode"

export async function GET() {
  try {
    const treasuryAddress = process.env.NEXT_PUBLIC_TREASURY_ADDRESS

    if (!treasuryAddress) {
      return NextResponse.json({ error: "Treasury address not configured" }, { status: 500 })
    }

    // Generate QR code for treasury address
    const qrCode = await QRCode.toDataURL(treasuryAddress)

    return NextResponse.json({ qrCode, address: treasuryAddress })
  } catch (error) {
    console.error("QR code generation error:", error)
    return NextResponse.json({ error: "Failed to generate QR code" }, { status: 500 })
  }
}
