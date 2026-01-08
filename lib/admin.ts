import { getDatabase } from "./db"
import { PRIZE_TIERS } from "./constants"
import { generateId } from "./db-helper"
import { addBalance, addLifetimeWon, addTotalScore } from "./db-helper"
import { calculateTicketPoints } from "./betting"

export interface ScoringRules {
  exactScore: number
  correctWinner: number
  winnerDiffBonus: number
}

export interface PrizeSettings {
  tier_name: string
  min_points: number
  max_points?: number
  pool_percentage: number
  min_guaranteed?: number
}

// Create a new round
export function createRound(vaultId: string, startDate: string, endDate: string) {
  const db = getDatabase()
  const lastRound = db.prepare("SELECT round_number FROM rounds WHERE vault_id = ? ORDER BY round_number DESC LIMIT 1").get(vaultId) as { round_number: number } | undefined

  const roundNumber = (lastRound?.round_number || 0) + 1
  const roundId = generateId()

  db.prepare(
    "INSERT INTO rounds (id, vault_id, round_number, start_date, end_date, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 'upcoming', datetime('now'), datetime('now'))"
  ).run(roundId, vaultId, roundNumber, startDate, endDate)

  const round = db.prepare("SELECT * FROM rounds WHERE id = ?").get(roundId) as any
  return round
}

// Add matches to a round
export function addMatches(roundId: string, matches: any[]) {
  const db = getDatabase()
  const results = []

  for (let i = 0; i < matches.length; i++) {
    const m = matches[i]
    const matchId = generateId()
    db.prepare(
      "INSERT INTO matches (id, round_id, match_number, team_a, team_b, league, scheduled_time, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'scheduled', datetime('now'), datetime('now'))"
    ).run(matchId, roundId, i + 1, m.team_a, m.team_b, m.league, m.scheduled_time)

    const match = db.prepare("SELECT * FROM matches WHERE id = ?").get(matchId) as any
    if (match) results.push(match)
  }

  return results
}

// Update match results
export function updateMatchResult(matchId: string, homeScore: number, awayScore: number) {
  const db = getDatabase()
  db.prepare(
    "UPDATE matches SET home_score = ?, away_score = ?, status = 'completed', updated_at = datetime('now') WHERE id = ?"
  ).run(homeScore, awayScore, matchId)

  const match = db.prepare("SELECT * FROM matches WHERE id = ?").get(matchId) as any
  return match
}

// Calculate and distribute prizes
export function calculateAndDistributePrizes(roundId: string) {
  const db = getDatabase()
  // Get round info
  const round = db.prepare("SELECT * FROM rounds WHERE id = ?").get(roundId) as any

  if (!round) throw new Error("Round not found")

  // Get all bets for this round
  const bets = db.prepare("SELECT * FROM bets WHERE round_id = ?").all(roundId) as any[]

  // Get all match results
  const matches = db.prepare("SELECT * FROM matches WHERE round_id = ?").all(roundId) as any[]

  if (!bets || !matches) throw new Error("Failed to fetch data")

  // Calculate points for each bet
  const results = new Map(matches.map((m: any) => [m.id, { home: m.home_score, away: m.away_score }]))

  const betScores = bets.map((bet: any) => {
    const picks = JSON.parse(bet.picks)
    const points = calculateTicketPoints(picks, results)
    return { ...bet, picks, total_points: points }
  })

  // Update bets with points
  for (const bet of betScores) {
    db.prepare("UPDATE bets SET total_points = ?, status = 'settled', updated_at = datetime('now') WHERE id = ?").run(bet.total_points, bet.id)
  }

  // Group bets by score tier and calculate prizes
  const totalPrizePool = round.total_entries * 0.9 // 90% payout

  for (const tier of PRIZE_TIERS) {
    const tieredBets = betScores.filter(
      (b: any) => b.total_points >= tier.minPoints && b.total_points <= (tier.maxPoints || 60),
    )

    if (tieredBets.length === 0) continue

    const tierPrize = (totalPrizePool * tier.poolPercentage) / 100
    const prizePerBet = tierPrize / tieredBets.length

    for (const bet of tieredBets) {
      const winnings = prizePerBet * bet.ticket_count
      const prizeCreditId = generateId()

      // Record prize credit
      db.prepare(
        "INSERT INTO prize_credits (id, user_id, round_id, bet_id, amount, score_tier, ticket_count, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))"
      ).run(prizeCreditId, bet.user_id, roundId, bet.id, winnings, tier.tier, bet.ticket_count)

      // Add to user balance
      addBalance(bet.user_id, winnings)
      addLifetimeWon(bet.user_id, winnings)
      addTotalScore(bet.user_id, bet.total_points)
    }
  }

  // Mark round as completed
  db.prepare("UPDATE rounds SET status = 'completed', updated_at = datetime('now') WHERE id = ?").run(roundId)
}

// Get scoring rules
export function getScoringRules(vaultId: string) {
  const db = getDatabase()
  const rules = db.prepare("SELECT * FROM scoring_rules WHERE vault_id = ?").get(vaultId) as any

  return rules || null
}

// Update scoring rules
export function updateScoringRules(vaultId: string, rules: ScoringRules) {
  const db = getDatabase()
  const existing = db.prepare("SELECT id FROM scoring_rules WHERE vault_id = ?").get(vaultId) as { id: string } | undefined

  if (existing) {
    db.prepare(
      "UPDATE scoring_rules SET exact_score = ?, correct_winner = ?, winner_diff_bonus = ?, updated_at = datetime('now') WHERE vault_id = ?"
    ).run(rules.exactScore, rules.correctWinner, rules.winnerDiffBonus, vaultId)
  } else {
    const id = generateId()
    db.prepare(
      "INSERT INTO scoring_rules (id, vault_id, exact_score, correct_winner, winner_diff_bonus, created_at, updated_at) VALUES (?, ?, ?, ?, ?, datetime('now'), datetime('now'))"
    ).run(id, vaultId, rules.exactScore, rules.correctWinner, rules.winnerDiffBonus)
  }

  const updated = db.prepare("SELECT * FROM scoring_rules WHERE vault_id = ?").get(vaultId) as any
  return updated
}

// Get withdrawal requests
export function getWithdrawalRequests(status?: string) {
  const db = getDatabase()
  let withdrawals: any[]

  if (status) {
    withdrawals = db.prepare("SELECT * FROM withdrawals WHERE status = ? ORDER BY requested_at ASC").all(status) as any[]
  } else {
    withdrawals = db.prepare("SELECT * FROM withdrawals ORDER BY requested_at ASC").all() as any[]
  }

  return withdrawals.map((w) => {
    const user = db.prepare("SELECT wallet_address FROM users WHERE id = ?").get(w.user_id) as { wallet_address: string } | undefined
    return {
      id: w.id,
      amount: w.amount,
      status: w.status,
      requested_at: w.requested_at,
      processed_at: w.processed_at,
      users: user ? { wallet_address: user.wallet_address } : null,
    }
  })
}

// Approve withdrawal
export function approveWithdrawal(withdrawalId: string, transactionHash: string) {
  const db = getDatabase()
  db.prepare(
    "UPDATE withdrawals SET status = 'completed', transaction_hash = ?, processed_at = datetime('now') WHERE id = ?"
  ).run(transactionHash, withdrawalId)

  const withdrawal = db.prepare("SELECT * FROM withdrawals WHERE id = ?").get(withdrawalId) as any
  return withdrawal
}

// Reject withdrawal
export function rejectWithdrawal(withdrawalId: string) {
  const db = getDatabase()
  // Get withdrawal details
  const withdrawal = db.prepare("SELECT user_id, amount FROM withdrawals WHERE id = ?").get(withdrawalId) as { user_id: string; amount: number } | undefined

  if (withdrawal) {
    // Refund to user balance
    addBalance(withdrawal.user_id, withdrawal.amount)
  }

  db.prepare("UPDATE withdrawals SET status = 'rejected' WHERE id = ?").run(withdrawalId)

  const updated = db.prepare("SELECT * FROM withdrawals WHERE id = ?").get(withdrawalId) as any
  return updated
}
