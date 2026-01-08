"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import type { Match, Pick } from "@/lib/betting"

interface MatchPickerProps {
  match: Match
  onPick: (pick: Pick) => void
  selected?: Pick
}

export function MatchPicker({ match, onPick, selected }: MatchPickerProps) {
  const [homeScore, setHomeScore] = useState(selected?.predicted_home ?? "")
  const [awayScore, setAwayScore] = useState(selected?.predicted_away ?? "")

  const handleConfirm = () => {
    if (homeScore === "" || awayScore === "") {
      alert("Please enter both scores")
      return
    }

    onPick({
      match_id: match.id,
      predicted_home: Number(homeScore),
      predicted_away: Number(awayScore),
    })
  }

  return (
    <Card className={`p-6 border-border transition-smooth ${selected ? "border-primary/50 bg-primary/5" : ""}`}>
      <div className="mb-4">
        <p className="text-xs text-muted mb-1">Match {match.match_number}</p>
        <div className="flex items-center justify-between mb-4">
          <div className="flex-1">
            <p className="font-semibold text-balance">{match.team_a}</p>
            <p className="text-xs text-muted">{match.league}</p>
          </div>
          <div className="px-4">
            <p className="text-xs text-muted text-center">vs</p>
          </div>
          <div className="flex-1 text-right">
            <p className="font-semibold text-balance">{match.team_b}</p>
            <p className="text-xs text-muted">{new Date(match.scheduled_time).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="text-xs text-muted mb-1 block">Predict Score</label>
          <Input
            type="number"
            value={homeScore}
            onChange={(e) => setHomeScore(e.target.value)}
            placeholder="0"
            className="text-center bg-card/50 border-border transition-smooth focus:border-primary"
            min="0"
            max="10"
          />
        </div>
        <div className="flex items-end justify-center pb-1 text-lg font-bold text-muted">:</div>
        <div className="flex-1">
          <label className="text-xs text-muted mb-1 block">Predict Score</label>
          <Input
            type="number"
            value={awayScore}
            onChange={(e) => setAwayScore(e.target.value)}
            placeholder="0"
            className="text-center bg-card/50 border-border transition-smooth focus:border-primary"
            min="0"
            max="10"
          />
        </div>
      </div>

      <Button
        onClick={handleConfirm}
        className={`w-full transition-smooth ${selected ? "bg-success hover:bg-success/90" : "bg-primary hover:bg-primary-dark"}`}
      >
        {selected ? "✓ Confirmed" : "Confirm Pick"}
      </Button>
    </Card>
  )
}
