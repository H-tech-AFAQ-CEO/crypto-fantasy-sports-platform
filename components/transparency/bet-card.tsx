"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface BetCardProps {
  address: string
  ticketCount: number
  entryAmount: number
  picks: any[]
  finalScore: string | null
  prizeWon: number
  date: string
}

export function BetCard({ address, ticketCount, entryAmount, picks, finalScore, prizeWon, date }: BetCardProps) {
  return (
    <Card className="p-6 border-border hover:border-primary/50 transition-smooth hover:shadow-lg hover:shadow-primary/5 cursor-pointer">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-muted mb-1">Address</p>
          <p className="font-mono font-semibold">{address}</p>
        </div>
        {prizeWon > 0 && (
          <Badge className="bg-success text-background animate-fade-in">Winner: ${prizeWon.toFixed(2)}</Badge>
        )}
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-4 text-sm">
        <div>
          <p className="text-muted mb-1">Tickets</p>
          <p className="font-semibold">{ticketCount}</p>
        </div>
        <div>
          <p className="text-muted mb-1">Entry Amount</p>
          <p className="font-semibold">${entryAmount.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-muted mb-1">Date</p>
          <p className="font-semibold text-xs">{new Date(date).toLocaleDateString()}</p>
        </div>
        <div>
          <p className="text-muted mb-1">Prize</p>
          <p className="font-semibold text-success">${prizeWon.toFixed(2)}</p>
        </div>
      </div>

      <details className="border-t border-border pt-4">
        <summary className="text-xs text-muted cursor-pointer hover:text-foreground transition-smooth">
          View Picks ({picks.length} matches)
        </summary>
        <div className="mt-3 space-y-2">
          {picks.map((pick, i) => (
            <div
              key={i}
              className="text-xs text-muted bg-card/50 p-2 rounded flex justify-between transition-smooth hover:bg-card"
            >
              <span>Match {i + 1}</span>
              <span className="font-mono">
                {pick.predicted_home}-{pick.predicted_away}
              </span>
            </div>
          ))}
        </div>
      </details>
    </Card>
  )
}
