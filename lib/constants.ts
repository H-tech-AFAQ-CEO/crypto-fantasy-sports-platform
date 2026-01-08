export const TICKET_PRICE = 10
export const MIN_DEPOSIT = 10
export const MIN_WITHDRAWAL = 10
export const RAKE_PERCENTAGE = 10
export const PAYOUT_PERCENTAGE = 90
export const MAX_MATCHES_PER_ROUND = 6
export const MAX_POINTS_PER_TICKET = 60

export const SCORING_DEFAULTS = {
  exactScore: 10,
  correctWinner: 5,
  winnerDiffBonus: 2,
  correctDraw: 5,
}

export const PRIZE_TIERS = [
  { name: "Jackpot", minPoints: 60, maxPoints: 60, poolPercentage: 50, tier: "jackpot" },
  { name: "Tier 2", minPoints: 45, maxPoints: 59, poolPercentage: 20, tier: "tier2" },
  { name: "Tier 3", minPoints: 30, maxPoints: 44, poolPercentage: 15, tier: "tier3" },
  { name: "Tier 4", minPoints: 20, maxPoints: 29, poolPercentage: 5, tier: "tier4" },
  { name: "No Win", minPoints: 0, maxPoints: 19, poolPercentage: 0, tier: "nowin" },
]

export const REFERRAL_DEFAULTS = {
  referrerBonus: 5,
  referredBonus: 5,
  minQualifyingBet: 10,
  monthlyLimit: 40,
}

export const BASE_RPC_URL = "https://base-rpc.publicnode.com"
export const USDC_ADDRESS_BASE = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"
