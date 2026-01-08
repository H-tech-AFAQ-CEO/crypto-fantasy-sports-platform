"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"

interface ReferralSectionProps {
  referralCode: string
  referralCount: number
  bonusEarned: number
}

export function ReferralSection({ referralCode, referralCount, bonusEarned }: ReferralSectionProps) {
  const [copied, setCopied] = useState(false)

  const referralUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/play?ref=${referralCode}`

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="p-6 border-border animate-fade-in">
      <h3 className="text-xl font-bold mb-4">Referral Program</h3>
      <div className="space-y-4">
        <div>
          <p className="text-sm text-muted mb-2">Your Referral Code</p>
          <div className="bg-card/50 rounded-lg p-4 font-mono text-sm break-all border border-border mb-2">
            {referralCode}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyLink}
            className="bg-transparent hover:bg-primary/10 transition-smooth"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Link Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Copy Link
              </>
            )}
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-border">
          <div className="transition-smooth hover:text-primary">
            <p className="text-xs text-muted mb-1">Referrals</p>
            <p className="text-2xl font-bold">{referralCount}</p>
          </div>
          <div className="transition-smooth hover:text-success">
            <p className="text-xs text-muted mb-1">Bonus Earned</p>
            <p className="text-2xl font-bold text-success">${bonusEarned.toFixed(2)}</p>
          </div>
        </div>

        <p className="text-xs text-muted pt-4">
          Earn $5 for each referral. They get $5 too! Must place at least one bet to qualify.
        </p>
      </div>
    </Card>
  )
}
