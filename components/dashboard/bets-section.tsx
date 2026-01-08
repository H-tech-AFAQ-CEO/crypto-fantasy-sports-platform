"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Bet {
  id: string
  ticket_count: number
  picks: any[]
  total_cost: number
  total_points: number
  total_prize: number
  status: "active" | "settled"
  created_at: string
  rounds: { id: string; round_number: number; status: string }
}

interface BetsSectionProps {
  title: string
  bets: Bet[]
}

export function BetsSection({ title, bets }: BetsSectionProps) {
  return (
    <div>
      <h3 className="text-2xl font-bold mb-6">{title}</h3>
      {bets.length === 0 ? (
        <Card className="p-6 border-border text-center text-muted animate-fade-in">
          <p>No bets yet</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {bets.map((bet, idx) => (
            <Card
              key={bet.id}
              className="p-6 border-border transition-smooth hover:border-primary/50 animate-fade-in-up"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm text-muted mb-1">Week {bet.rounds.round_number}</p>
                  <p className="font-semibold">
                    {bet.ticket_count} ticket{bet.ticket_count !== 1 ? "s" : ""}
                  </p>
                </div>
                <Badge variant={bet.status === "active" ? "default" : "secondary"}>
                  {bet.status === "active" ? "Pending" : "Settled"}
                </Badge>
              </div>

              <div className="grid md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-muted mb-1">Entry Amount</p>
                  <p className="font-semibold">${bet.total_cost.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-muted mb-1">Points</p>
                  <p className="font-semibold">{bet.total_points || "—"}</p>
                </div>
                <div>
                  <p className="text-muted mb-1">Prize</p>
                  <p className="font-semibold text-success">${bet.total_prize.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-muted mb-1">Date</p>
                  <p className="font-semibold">{new Date(bet.created_at).toLocaleDateString()}</p>
                </div>
              </div>

              <details className="mt-4 pt-4 border-t border-border">
                <summary className="text-xs text-muted cursor-pointer hover:text-foreground transition-smooth">
                  View Picks ({bet.picks.length} matches)
                </summary>
                <div className="mt-3 space-y-2">
                  {bet.picks.map((pick, i) => (
                    <div key={i} className="text-xs text-muted bg-card/50 p-2 rounded transition-smooth hover:bg-card">
                      Match {i + 1}: {pick.predicted_home}-{pick.predicted_away}
                    </div>
                  ))}
                </div>
              </details>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
