"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BalanceSection } from "@/components/dashboard/balance-section"
import { ScoreChart } from "@/components/dashboard/score-chart"
import { BetsSection } from "@/components/dashboard/bets-section"
import { WithdrawalSection } from "@/components/dashboard/withdrawal-section"
import { ReferralSection } from "@/components/dashboard/referral-section"
import useSWR from "swr"
import { Loader, LogOut } from "lucide-react"

export default function DashboardPage() {
  const [address, setAddress] = useState<string | null>(null)
  const [scoreData, setScoreData] = useState<any[]>([])
  const router = useRouter()

  useEffect(() => {
    const wallet = localStorage.getItem("connected_wallet")
    if (!wallet) {
      router.push("/connect")
    } else {
      setAddress(wallet)
    }
  }, [router])

  const { data: userData, isLoading: userLoading } = useSWR(
    address ? `/api/users/${address}` : null,
    (url) => fetch(url).then((r) => r.json()),
    { refreshInterval: 10000 },
  )

  const { data: activeBets } = useSWR(
    address ? `/api/bets/active?address=${address}` : null,
    (url) => fetch(url).then((r) => r.json()),
    { refreshInterval: 30000 },
  )

  const { data: pastBets } = useSWR(address ? `/api/bets/past?address=${address}` : null, (url) =>
    fetch(url).then((r) => r.json()),
  )

  const handleLogout = () => {
    localStorage.removeItem("connected_wallet")
    router.push("/")
  }

  const handleWithdraw = async (amount: number) => {
    const response = await fetch("/api/withdrawals/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userAddress: address, amount }),
    })

    if (!response.ok) throw new Error("Failed to submit withdrawal")
  }

  if (!address || userLoading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="w-8 h-8 animate-spin text-primary" />
      </div>
    )

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-background to-card/50">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="flex justify-between items-center mb-12 animate-fade-in">
            <div>
              <h1 className="text-4xl font-bold mb-2">Your Dashboard</h1>
              <p className="text-muted">
                {address.slice(0, 6)}...{address.slice(-4)}
              </p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="bg-transparent hover:bg-destructive/10 text-destructive transition-smooth"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Disconnect
            </Button>
          </div>

          {/* Balance Overview */}
          {userData && (
            <div className="animate-fade-in-up">
              <BalanceSection
                balance={userData.internal_balance || 0}
                totalWagered={userData.lifetime_wagered || 0}
                totalWon={userData.lifetime_won || 0}
              />
            </div>
          )}

          <Tabs defaultValue="bets" className="space-y-6">
            <TabsList className="bg-card border-border">
              <TabsTrigger value="bets">Active Bets</TabsTrigger>
              <TabsTrigger value="history">Bet History</TabsTrigger>
              <TabsTrigger value="stats">Stats</TabsTrigger>
              <TabsTrigger value="referral">Referral</TabsTrigger>
              <TabsTrigger value="withdraw">Withdraw</TabsTrigger>
            </TabsList>

            {/* Active Bets */}
            <TabsContent value="bets" className="space-y-6 animate-fade-in">
              <BetsSection title="Active Bets" bets={activeBets || []} />
            </TabsContent>

            {/* Bet History */}
            <TabsContent value="history" className="space-y-6 animate-fade-in">
              <BetsSection title="Past Bets" bets={pastBets || []} />
            </TabsContent>

            {/* Stats */}
            <TabsContent value="stats" className="space-y-6 animate-fade-in">
              <Card className="p-6 border-border">
                <h3 className="text-xl font-bold mb-6">Score History</h3>
                <ScoreChart data={scoreData} />
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 border-border hover:border-primary/50 transition-smooth">
                  <h3 className="text-sm font-semibold text-muted mb-2">Lifetime Score</h3>
                  <p className="text-3xl font-bold">{userData?.total_score || 0} pts</p>
                </Card>
                <Card className="p-6 border-border hover:border-primary/50 transition-smooth">
                  <h3 className="text-sm font-semibold text-muted mb-2">Year Score</h3>
                  <p className="text-3xl font-bold">{userData?.year_score || 0} pts</p>
                </Card>
              </div>
            </TabsContent>

            {/* Referral */}
            <TabsContent value="referral" className="animate-fade-in">
              {userData && (
                <ReferralSection referralCode={userData.referral_code || ""} referralCount={0} bonusEarned={0} />
              )}
            </TabsContent>

            {/* Withdrawal */}
            <TabsContent value="withdraw" className="animate-fade-in">
              {userData && <WithdrawalSection balance={userData.internal_balance || 0} onWithdraw={handleWithdraw} />}
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </>
  )
}
