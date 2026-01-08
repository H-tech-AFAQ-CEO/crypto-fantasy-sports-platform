"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { BetCard } from "@/components/transparency/bet-card"
import useSWR from "swr"
import { useState } from "react"
import { Search, Loader } from "lucide-react"

export default function AllBetsPage() {
  const [search, setSearch] = useState("")
  const { data: bets, isLoading } = useSWR("/api/transparency/bets", (url) => fetch(url).then((r) => r.json()), {
    refreshInterval: 30000,
  })

  const filteredBets = bets?.filter((bet: any) => (search ? bet.masked_address.includes(search) : true)) || []

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-background to-card/50">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="mb-12 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">All Bets</h1>
            <p className="text-muted">View all public bets (addresses masked for privacy)</p>
          </div>

          <div className="mb-8 animate-fade-in-up">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
              <Input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by masked address..."
                className="pl-10 bg-card/50 border-border transition-smooth focus:border-primary"
              />
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : filteredBets.length === 0 ? (
            <Card className="p-12 border-border text-center text-muted animate-fade-in">
              <p>No bets found. Rounds will appear here as they're completed.</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredBets.map((bet: any, idx: number) => (
                <div key={bet.id} className="animate-fade-in-up" style={{ animationDelay: `${idx * 50}ms` }}>
                  <BetCard
                    address={bet.masked_address}
                    ticketCount={bet.ticket_count}
                    entryAmount={bet.total_cost}
                    picks={bet.picks}
                    finalScore={bet.final_score}
                    prizeWon={bet.total_prize}
                    date={bet.created_at}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
