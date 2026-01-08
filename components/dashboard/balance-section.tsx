"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface BalanceSectionProps {
  balance: number
  totalWagered: number
  totalWon: number
}

export function BalanceSection({ balance, totalWagered, totalWon }: BalanceSectionProps) {
  const winRate = totalWagered > 0 ? ((totalWon / totalWagered) * 100).toFixed(1) : "0"

  return (
    <div className="grid md:grid-cols-3 gap-6 mb-12">
      <Card className="p-6 border-border transition-smooth hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
        <h3 className="text-sm font-semibold text-muted mb-2">Current Balance</h3>
        <div className="text-4xl font-bold text-primary mb-4 animate-fade-in">${balance.toFixed(2)}</div>
        <Link href="/deposit">
          <Button size="sm" className="w-full bg-success hover:bg-success/90 text-background transition-smooth">
            Deposit More
          </Button>
        </Link>
      </Card>

      <Card className="p-6 border-border transition-smooth hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
        <h3 className="text-sm font-semibold text-muted mb-2">Total Wagered</h3>
        <div className="text-3xl font-bold mb-4">${totalWagered.toFixed(2)}</div>
        <p className="text-xs text-muted">Lifetime</p>
      </Card>

      <Card className="p-6 border-border transition-smooth hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
        <h3 className="text-sm font-semibold text-muted mb-2">Total Won</h3>
        <div className="text-3xl font-bold text-success mb-4">${totalWon.toFixed(2)}</div>
        <p className="text-xs text-muted">Win Rate: {winRate}%</p>
      </Card>
    </div>
  )
}
