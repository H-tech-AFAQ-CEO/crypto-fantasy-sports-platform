"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { PrizeEntry } from "@/components/transparency/prize-entry"
import useSWR from "swr"
import { Loader } from "lucide-react"

export default function PrizesPage() {
  const { data: prizes, isLoading } = useSWR("/api/transparency/prizes", (url) => fetch(url).then((r) => r.json()))

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-background to-card/50">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="mb-12 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">Prize Credits</h1>
            <p className="text-muted">View all prize distributions by tier (addresses masked for privacy)</p>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : prizes && prizes.length > 0 ? (
            <div className="space-y-4">
              {prizes.map((prize: any, idx: number) => (
                <div key={prize.id} className="animate-fade-in-up" style={{ animationDelay: `${idx * 50}ms` }}>
                  <PrizeEntry
                    address={prize.masked_address}
                    prizeAmount={prize.amount}
                    scoreTier={prize.score_tier}
                    ticketCount={prize.ticket_count}
                    date={prize.created_at}
                    vault="Main Vault"
                  />
                </div>
              ))}
            </div>
          ) : (
            <Card className="p-12 border-border text-center text-muted animate-fade-in">
              <p>No prizes yet. Completed rounds will appear here.</p>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
