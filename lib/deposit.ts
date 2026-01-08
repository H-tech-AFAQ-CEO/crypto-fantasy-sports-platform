import { getDatabase } from "./db"
import { addBalance } from "./db-helper"

// Record a deposit detection from blockchain listener
export function recordDeposit(userId: string, amount: string, transactionHash: string, fromAddress: string) {
  const db = getDatabase()
  const user = db.prepare("SELECT id FROM users WHERE id = ?").get(userId) as { id: string } | undefined

  if (!user) throw new Error("User not found")

  const depositAmount = Number.parseFloat(amount)
  const newBalance = addBalance(userId, depositAmount)

  // Log deposit for auditing
  console.log(`[Deposit] User: ${userId}, Amount: ${amount}, Hash: ${transactionHash}`)

  return { userId, amount, transactionHash, newBalance: newBalance.toString() }
}

// Get user's deposit history
export function getDepositHistory(userId: string) {
  // Query blockchain event logs (implementation depends on Alchemy webhook setup)
  console.log(`Fetching deposit history for user: ${userId}`)
  return []
}
