"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Lock } from "lucide-react"

export default function AdminPage() {
  const [password, setPassword] = useState("")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = () => {
    const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "admin123"

    if (password === adminPassword) {
      setIsAuthenticated(true)
      setError("")
    } else {
      setError("Invalid password")
    }
  }

  if (!isAuthenticated) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gradient-to-b from-background to-card/50">
          <div className="max-w-md mx-auto px-4 py-40">
            <Card className="p-8 border-border animate-fade-in">
              <div className="flex justify-center mb-6">
                <Lock className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl font-bold text-center mb-6">Admin Panel</h1>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted mb-2 block">Password</label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleLogin()}
                    placeholder="Enter admin password"
                    className="bg-card/50 border-border transition-smooth focus:border-primary"
                  />
                </div>

                {error && <p className="text-sm text-destructive animate-fade-in">{error}</p>}

                <Button
                  onClick={handleLogin}
                  className="w-full bg-primary hover:bg-primary-dark text-background transition-smooth"
                >
                  Login
                </Button>
              </div>
            </Card>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-background to-card/50">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <h1 className="text-4xl font-bold mb-12 animate-fade-in">Admin Panel</h1>

          <Tabs defaultValue="rounds" className="space-y-6">
            <TabsList className="bg-card border-border">
              <TabsTrigger value="rounds">Rounds</TabsTrigger>
              <TabsTrigger value="scoring">Scoring</TabsTrigger>
              <TabsTrigger value="prizes">Prizes</TabsTrigger>
              <TabsTrigger value="withdrawals">Withdrawals</TabsTrigger>
              <TabsTrigger value="referrals">Referrals</TabsTrigger>
            </TabsList>

            {/* Rounds Management */}
            <TabsContent value="rounds" className="animate-fade-in">
              <Card className="p-6 border-border">
                <h2 className="text-2xl font-bold mb-6">Round Management</h2>
                <AdminRoundsPanel />
              </Card>
            </TabsContent>

            {/* Scoring Rules */}
            <TabsContent value="scoring" className="animate-fade-in">
              <Card className="p-6 border-border">
                <h2 className="text-2xl font-bold mb-6">Scoring Rules</h2>
                <AdminScoringPanel />
              </Card>
            </TabsContent>

            {/* Prize Settings */}
            <TabsContent value="prizes" className="animate-fade-in">
              <Card className="p-6 border-border">
                <h2 className="text-2xl font-bold mb-6">Prize Distribution</h2>
                <AdminPrizesPanel />
              </Card>
            </TabsContent>

            {/* Withdrawals */}
            <TabsContent value="withdrawals" className="animate-fade-in">
              <Card className="p-6 border-border">
                <h2 className="text-2xl font-bold mb-6">Withdrawal Requests</h2>
                <AdminWithdrawalsPanel />
              </Card>
            </TabsContent>

            {/* Referrals */}
            <TabsContent value="referrals" className="animate-fade-in">
              <Card className="p-6 border-border">
                <h2 className="text-2xl font-bold mb-6">Referral Management</h2>
                <AdminReferralsPanel />
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </>
  )
}

function AdminRoundsPanel() {
  return (
    <div className="space-y-4">
      <p className="text-muted text-sm">Create and manage rounds, add matches, and enter results.</p>
      <Button className="bg-primary hover:bg-primary-dark text-background transition-smooth">Create New Round</Button>
    </div>
  )
}

function AdminScoringPanel() {
  return (
    <div className="space-y-4">
      <p className="text-muted text-sm">Configure scoring rules for exact scores, correct winners, and bonuses.</p>
      <div className="space-y-3">
        <Input
          placeholder="Exact Score Points (default: 10)"
          className="bg-card/50 border-border transition-smooth focus:border-primary"
        />
        <Input
          placeholder="Correct Winner Points (default: 5)"
          className="bg-card/50 border-border transition-smooth focus:border-primary"
        />
        <Input
          placeholder="Correct Diff Bonus (default: 2)"
          className="bg-card/50 border-border transition-smooth focus:border-primary"
        />
      </div>
      <Button className="bg-primary hover:bg-primary-dark text-background transition-smooth">Save Rules</Button>
    </div>
  )
}

function AdminPrizesPanel() {
  return (
    <div className="space-y-4">
      <p className="text-muted text-sm">Manage prize tiers and minimum guaranteed amounts.</p>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {[
          { tier: "Jackpot (60 pts)", percentage: 50 },
          { tier: "Tier 2 (45-59 pts)", percentage: 20 },
          { tier: "Tier 3 (30-44 pts)", percentage: 15 },
          { tier: "Tier 4 (20-29 pts)", percentage: 5 },
        ].map((t) => (
          <div
            key={t.tier}
            className="p-3 bg-card/50 rounded-lg border border-border flex justify-between items-center transition-smooth hover:border-primary/50"
          >
            <span className="text-sm">{t.tier}</span>
            <Input type="number" value={t.percentage} className="bg-card border-border w-24" readOnly />
          </div>
        ))}
      </div>
      <Button className="bg-primary hover:bg-primary-dark text-background transition-smooth">Update Prizes</Button>
    </div>
  )
}

function AdminWithdrawalsPanel() {
  return (
    <div className="space-y-4">
      <p className="text-muted text-sm">Review and approve/reject withdrawal requests.</p>
      <div className="space-y-2">
        <p className="text-xs text-muted">Pending withdrawals will appear here</p>
      </div>
    </div>
  )
}

function AdminReferralsPanel() {
  return (
    <div className="space-y-4">
      <p className="text-muted text-sm">Configure referral bonuses and limits.</p>
      <div className="space-y-3">
        <Input
          placeholder="Referrer Bonus (default: $5)"
          className="bg-card/50 border-border transition-smooth focus:border-primary"
        />
        <Input
          placeholder="Referred Bonus (default: $5)"
          className="bg-card/50 border-border transition-smooth focus:border-primary"
        />
        <Input
          placeholder="Min Qualifying Bet (default: $10)"
          className="bg-card/50 border-border transition-smooth focus:border-primary"
        />
        <Input
          placeholder="Monthly Limit per Referrer (default: 40)"
          className="bg-card/50 border-border transition-smooth focus:border-primary"
        />
      </div>
      <Button className="bg-primary hover:bg-primary-dark text-background transition-smooth">Save Settings</Button>
    </div>
  )
}
