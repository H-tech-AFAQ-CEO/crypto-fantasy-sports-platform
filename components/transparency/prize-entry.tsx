"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface PrizeEntryProps {
  address: string
  prizeAmount: number
  scoreTier: string
  ticketCount: number
  date: string
  vault: string
}

export function PrizeEntry({ address, prizeAmount, scoreTier, ticketCount, date, vault }: PrizeEntryProps) {
  const tierLabels: Record<string, string> = {
    jackpot: "Jackpot (60 pts)",
    tier2: "Tier 2 (45-59 pts)",
    tier3: "Tier 3 (30-44 pts)",
    tier4: "Tier 4 (20-29 pts)",
  }

  const tierColors: Record<string, string> = {
    jackpot: "bg-yellow-500/20 text-yellow-300",
    tier2: "bg-orange-500/20 text-orange-300",
    tier3: "bg-blue-500/20 text-blue-300",
    tier4: "bg-green-500/20 text-green-300",
  }

  return (
    <Card className="p-4 border-border">
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="text-sm text-muted mb-1">{address}</p>
          <p className="text-lg font-bold text-success">${prizeAmount.toFixed(2)}</p>
        </div>
        <Badge className={tierColors[scoreTier] || "bg-muted"}>{tierLabels[scoreTier] || scoreTier}</Badge>
      </div>

      <div className="flex justify-between text-xs text-muted">
        <span>
          {ticketCount} ticket{ticketCount !== 1 ? "s" : ""}
        </span>
        <span>{new Date(date).toLocaleDateString()}</span>
      </div>
    </Card>
  )
}
