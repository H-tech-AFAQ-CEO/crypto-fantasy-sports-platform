"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MIN_WITHDRAWAL } from "@/lib/constants"

interface WithdrawalSectionProps {
  balance: number
  onWithdraw: (amount: number) => Promise<void>
}

export function WithdrawalSection({ balance, onWithdraw }: WithdrawalSectionProps) {
  const [amount, setAmount] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleWithdraw = async () => {
    if (!amount || Number(amount) < MIN_WITHDRAWAL) {
      alert(`Minimum withdrawal: $${MIN_WITHDRAWAL}`)
      return
    }

    if (Number(amount) > balance) {
      alert("Insufficient balance")
      return
    }

    setIsLoading(true)
    try {
      await onWithdraw(Number(amount))
      setAmount("")
      alert("Withdrawal request submitted!")
    } catch (error) {
      alert("Failed to submit withdrawal request")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="p-6 border-border animate-fade-in">
      <h3 className="text-xl font-bold mb-4">Withdraw USDC</h3>
      <div className="space-y-4">
        <div>
          <label className="text-sm text-muted mb-2 block">Amount (min ${MIN_WITHDRAWAL})</label>
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="bg-card/50 border-border transition-smooth focus:border-primary"
            min={MIN_WITHDRAWAL}
            max={balance}
          />
        </div>

        <Button
          onClick={handleWithdraw}
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary-dark text-background disabled:opacity-50 transition-smooth"
        >
          {isLoading ? "Processing..." : "Request Withdrawal"}
        </Button>

        <p className="text-xs text-muted">Admin will process your request within 24 hours</p>
      </div>
    </Card>
  )
}
