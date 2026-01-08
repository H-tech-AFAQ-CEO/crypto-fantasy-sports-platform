"use client"

import { useEffect, useState } from "react"
import { formatUSDC } from "@/lib/wallet"
import useSWR from "swr"

interface BalanceDisplayProps {
  walletAddress?: string
}

export function BalanceDisplay({ walletAddress }: BalanceDisplayProps) {
  const [userBalance, setUserBalance] = useState<string>("0")

  // Fetch user's internal balance from database
  const { data: userData } = useSWR(
    walletAddress ? `/api/users/${walletAddress}` : null,
    async (url) => {
      const res = await fetch(url)
      return res.json()
    },
    { refreshInterval: 5000 }, // Update every 5 seconds
  )

  useEffect(() => {
    if (userData?.internal_balance) {
      setUserBalance(userData.internal_balance)
    }
  }, [userData])

  return (
    <div className="text-center">
      <p className="text-sm text-muted mb-1">Internal Balance</p>
      <div className="text-3xl font-bold text-primary">${formatUSDC(userBalance)}</div>
      <p className="text-xs text-muted mt-2">USDC on Base</p>
    </div>
  )
}
