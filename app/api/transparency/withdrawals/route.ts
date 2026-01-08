import { type NextRequest, NextResponse } from "next/server"
import { mockWithdrawals } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json(mockWithdrawals.filter((w) => w.status === "completed"))
  } catch (error) {
    console.error("Error fetching transparency withdrawals:", error)
    return NextResponse.json({ error: "Failed to fetch withdrawals" }, { status: 500 })
  }
}
