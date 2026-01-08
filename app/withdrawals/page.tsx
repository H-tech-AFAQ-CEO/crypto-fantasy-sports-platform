"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { WithdrawalEntry } from "@/components/transparency/withdrawal-entry"
import useSWR from "swr"
import { Loader } from "lucide-react"

export default function WithdrawalsPage() {
  const { data: withdrawals, isLoading } = useSWR("/api/transparency/withdrawals", (url) =>
    fetch(url).then((r) => r.json()),
  )

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-background to-card/50">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="mb-12 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">Withdrawals</h1>
            <p className="text-muted">View all withdrawal transactions (addresses masked for privacy)</p>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : withdrawals && withdrawals.length > 0 ? (
            <div className="space-y-4">
              {withdrawals.map((withdrawal: any, idx: number) => (
                <div key={withdrawal.id} className="animate-fade-in-up" style={{ animationDelay: `${idx * 50}ms` }}>
                  <WithdrawalEntry
                    address={withdrawal.masked_address}
                    amount={withdrawal.amount}
                    status={withdrawal.status}
                    transactionHash={withdrawal.transaction_hash}
                    date={withdrawal.requested_at}
                  />
                </div>
              ))}
            </div>
          ) : (
            <Card className="p-12 border-border text-center text-muted animate-fade-in">
              <p>No withdrawals yet.</p>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
