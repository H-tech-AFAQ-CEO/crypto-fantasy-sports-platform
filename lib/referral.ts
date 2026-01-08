import { nanoid } from "nanoid"

// Generate a unique referral code
export function generateReferralCode(): string {
  return nanoid(10).toUpperCase()
}

// Parse referral code from URL
export function getReferralCodeFromUrl(): string | null {
  if (typeof window === "undefined") return null

  const searchParams = new URLSearchParams(window.location.search)
  return searchParams.get("ref")
}

// Validate referral code format
export function isValidReferralCode(code: string): boolean {
  return /^[A-Z0-9]{10}$/.test(code)
}
