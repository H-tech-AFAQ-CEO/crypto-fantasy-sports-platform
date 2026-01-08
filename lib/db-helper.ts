import { getDatabase } from "./db"
import { randomUUID } from "crypto"

// Helper to generate UUID
export function generateId(): string {
  return randomUUID()
}

// Helper to subtract balance
export function subtractBalance(userId: string, amount: number): number {
  const db = getDatabase()
  const user = db.prepare("SELECT internal_balance FROM users WHERE id = ?").get(userId) as { internal_balance: number } | undefined

  if (!user) throw new Error("User not found")

  const newBalance = Math.max(0, user.internal_balance - amount)

  db.prepare("UPDATE users SET internal_balance = ?, updated_at = datetime('now') WHERE id = ?").run(newBalance, userId)

  return newBalance
}

// Helper to add balance
export function addBalance(userId: string, amount: number): number {
  const db = getDatabase()
  const user = db.prepare("SELECT internal_balance FROM users WHERE id = ?").get(userId) as { internal_balance: number } | undefined

  if (!user) throw new Error("User not found")

  const newBalance = user.internal_balance + amount

  db.prepare("UPDATE users SET internal_balance = ?, updated_at = datetime('now') WHERE id = ?").run(newBalance, userId)

  return newBalance
}

// Helper to add lifetime wagered
export function addLifetimeWagered(userId: string, amount: number): number {
  const db = getDatabase()
  const user = db.prepare("SELECT lifetime_wagered FROM users WHERE id = ?").get(userId) as { lifetime_wagered: number } | undefined

  if (!user) throw new Error("User not found")

  const newTotal = user.lifetime_wagered + amount

  db.prepare("UPDATE users SET lifetime_wagered = ?, updated_at = datetime('now') WHERE id = ?").run(newTotal, userId)

  return newTotal
}

// Helper to add lifetime won
export function addLifetimeWon(userId: string, amount: number): number {
  const db = getDatabase()
  const user = db.prepare("SELECT lifetime_won FROM users WHERE id = ?").get(userId) as { lifetime_won: number } | undefined

  if (!user) throw new Error("User not found")

  const newTotal = user.lifetime_won + amount

  db.prepare("UPDATE users SET lifetime_won = ?, updated_at = datetime('now') WHERE id = ?").run(newTotal, userId)

  return newTotal
}

// Helper to add total score
export function addTotalScore(userId: string, points: number): number {
  const db = getDatabase()
  const user = db.prepare("SELECT total_score FROM users WHERE id = ?").get(userId) as { total_score: number } | undefined

  if (!user) throw new Error("User not found")

  const newTotal = user.total_score + points

  db.prepare("UPDATE users SET total_score = ?, updated_at = datetime('now') WHERE id = ?").run(newTotal, userId)

  return newTotal
}

// Helper to generate referral code
export function generateReferralCode(): string {
  const db = getDatabase()
  let code: string
  let isUnique = false

  while (!isUnique) {
    code = Math.random().toString(36).substring(2, 12).toUpperCase()
    const existing = db.prepare("SELECT id FROM users WHERE referral_code = ?").get(code)
    if (!existing) {
      isUnique = true
    }
  }

  return code!
}

