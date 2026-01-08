import { getDatabase } from "./db"
import { TICKET_PRICE, SCORING_DEFAULTS } from "./constants"
import { generateId, subtractBalance, addLifetimeWagered } from "./db-helper"

export interface Match {
  id: string
  team_a: string
  team_b: string
  league: string
  scheduled_time: string
  match_number: number
}

export interface Pick {
  match_id: string
  predicted_home: number
  predicted_away: number
}

export interface CartItem {
  id: string
  picks: Pick[]
  quantity: number
  total_cost: number
}

// Get active round with matches
export function getActiveRound() {
  const db = getDatabase()
  const round = db.prepare("SELECT * FROM rounds WHERE status = 'upcoming' ORDER BY start_date ASC LIMIT 1").get() as any

  if (!round) return null

  const matches = db.prepare("SELECT * FROM matches WHERE round_id = ? ORDER BY match_number ASC").all(round.id) as any[]

  return {
    ...round,
    matches: matches.map((m) => ({
      id: m.id,
      match_number: m.match_number,
      team_a: m.team_a,
      team_b: m.team_b,
      league: m.league,
      scheduled_time: m.scheduled_time,
      home_score: m.home_score,
      away_score: m.away_score,
    })),
  }
}

// Calculate points for a single prediction
export function calculateTicketPoints(picks: Pick[], results: Map<string, { home: number; away: number }>) {
  let points = 0

  picks.forEach((pick) => {
    const result = results.get(pick.match_id)
    if (!result) return

    const { predicted_home, predicted_away } = pick
    const { home, away } = result

    // Exact score match
    if (predicted_home === home && predicted_away === away) {
      points += SCORING_DEFAULTS.exactScore
    }
    // Correct winner or draw
    else if (
      (predicted_home > predicted_away && home > away) ||
      (predicted_home < predicted_away && home < away) ||
      (predicted_home === predicted_away && home === away)
    ) {
      points += SCORING_DEFAULTS.correctWinner

      // Correct goal difference
      const predictedDiff = predicted_home - predicted_away
      const actualDiff = home - away
      if (Math.sign(predictedDiff) === Math.sign(actualDiff) && Math.abs(predictedDiff) === Math.abs(actualDiff)) {
        points += SCORING_DEFAULTS.winnerDiffBonus
      }
    }
  })

  return Math.min(points, 60) // Max 60 points
}

// Create bets from cart
export function createBetsFromCart(userId: string, roundId: string, cartItems: CartItem[]) {
  const db = getDatabase()
  const results = []

  for (const item of cartItems) {
    const totalCost = item.quantity * TICKET_PRICE
    const betId = generateId()
    const picksJson = JSON.stringify(item.picks)

    db.prepare(
      "INSERT INTO bets (id, user_id, round_id, ticket_count, picks, total_cost, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 'active', datetime('now'), datetime('now'))"
    ).run(betId, userId, roundId, item.quantity, picksJson, totalCost)

    const bet = db.prepare("SELECT * FROM bets WHERE id = ?").get(betId) as any
    if (bet) {
      bet.picks = JSON.parse(bet.picks)
      results.push(bet)
    }
  }

  // Deduct from user balance
  const totalSpent = cartItems.reduce((sum, item) => sum + item.total_cost, 0)

  subtractBalance(userId, totalSpent)
  addLifetimeWagered(userId, totalSpent)

  return results
}

// Get user's active bets
export function getUserActiveBets(userId: string, roundId?: string) {
  const db = getDatabase()
  let bets: any[]

  if (roundId) {
    bets = db.prepare("SELECT * FROM bets WHERE user_id = ? AND round_id = ? AND status = 'active' ORDER BY created_at DESC").all(userId, roundId) as any[]
  } else {
    bets = db.prepare("SELECT * FROM bets WHERE user_id = ? AND status = 'active' ORDER BY created_at DESC").all(userId) as any[]
  }

  return bets.map((bet) => {
    const round = db.prepare("SELECT id, round_number, status, end_date FROM rounds WHERE id = ?").get(bet.round_id) as any
    return {
      id: bet.id,
      ticket_count: bet.ticket_count,
      picks: JSON.parse(bet.picks),
      total_cost: bet.total_cost,
      total_points: bet.total_points,
      total_prize: bet.total_prize,
      created_at: bet.created_at,
      rounds: round ? {
        id: round.id,
        round_number: round.round_number,
        status: round.status,
        end_date: round.end_date,
      } : null,
    }
  })
}

// Get user's past bets
export function getUserPastBets(userId: string) {
  const db = getDatabase()
  const bets = db.prepare("SELECT * FROM bets WHERE user_id = ? AND status = 'settled' ORDER BY created_at DESC").all(userId) as any[]

  return bets.map((bet) => {
    const round = db.prepare("SELECT id, round_number, status FROM rounds WHERE id = ?").get(bet.round_id) as any
    return {
      id: bet.id,
      ticket_count: bet.ticket_count,
      picks: JSON.parse(bet.picks),
      total_cost: bet.total_cost,
      total_points: bet.total_points,
      total_prize: bet.total_prize,
      created_at: bet.created_at,
      rounds: round ? {
        id: round.id,
        round_number: round.round_number,
        status: round.status,
      } : null,
    }
  })
}
