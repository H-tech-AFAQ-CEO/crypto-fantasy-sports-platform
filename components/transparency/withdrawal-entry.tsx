"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"

interface WithdrawalEntryProps {
  address: string
  amount: number
  status: "pending" | "completed" | "rejected"
  transactionHash?: string
  date: string
}

export function WithdrawalEntry({ address, amount, status, transactionHash, date }: WithdrawalEntryProps) {
  const statusColors = {
    pending: "bg-yellow-500/20 text-yellow-300",
    completed: "bg-success/20 text-success",
    rejected: "bg-destructive/20 text-destructive",
  }

  return (
    <Card className="p-4 border-border">
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="text-sm text-muted mb-1">{address}</p>
          <p className="text-lg font-bold">${amount.toFixed(2)}</p>
        </div>
        <Badge className={statusColors[status]}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
      </div>

      <div className="flex justify-between items-center text-xs text-muted">
        <span>{new Date(date).toLocaleDateString()}</span>
        {transactionHash && (
          <a
            href={`https://basescan.org/tx/${transactionHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary-light flex items-center gap-1"
          >
            View TX
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </Card>
  )
}
