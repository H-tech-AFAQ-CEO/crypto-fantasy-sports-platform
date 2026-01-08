"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MatchPicker } from "@/components/betting/match-picker"
import { Cart } from "@/components/betting/cart"
import { getActiveRound, createBetsFromCart, type CartItem, type Pick } from "@/lib/betting"
import useSWR from "swr"
import { Loader } from "lucide-react"

export default function PlayPage() {
  const [address, setAddress] = useState<string | null>(null)
  const [currentPicks, setCurrentPicks] = useState<Pick[]>([])
  const [quantity, setQuantity] = useState(1)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const { data: round } = useSWR("active-round", getActiveRound, { refreshInterval: 30000 })
  const { data: userData } = useSWR(address ? `/api/users/${address}` : null, (url) => fetch(url).then((r) => r.json()))

  useEffect(() => {
    const wallet = localStorage.getItem("connected_wallet")
    if (!wallet) {
      router.push("/connect")
    } else {
      setAddress(wallet)
    }
  }, [router])

  if (!address || !round)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="w-8 h-8 animate-spin text-primary" />
      </div>
    )

  const handlePick = (pick: Pick) => {
    setCurrentPicks((prev) => {
      const filtered = prev.filter((p) => p.match_id !== pick.match_id)
      return [...filtered, pick]
    })
  }

  const handleAddToCart = () => {
    if (currentPicks.length !== round.matches.length) {
      alert("Please pick all 6 matches")
      return
    }

    const cartItem: CartItem = {
      id: `${Date.now()}-${Math.random()}`,
      picks: currentPicks,
      quantity,
      total_cost: quantity * 10,
    }

    setCartItems((prev) => [...prev, cartItem])
    setCurrentPicks([])
    setQuantity(1)
  }

  const handleRemoveFromCart = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId))
  }

  const handleCheckout = async () => {
    if (!address || !round) return

    setIsLoading(true)
    try {
      await createBetsFromCart(address, round.id, cartItems)
      alert("Bets placed successfully!")
      setCartItems([])
      router.push("/dashboard")
    } catch (error) {
      alert("Failed to place bets: " + (error instanceof Error ? error.message : "Unknown error"))
    } finally {
      setIsLoading(false)
    }
  }

  const matchesToPick = round.matches.length
  const currentPicksCount = currentPicks.length

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-background to-card/50">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="mb-12 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2 text-balance">Week {round.round_number} Predictions</h1>
            <p className="text-muted">Pick exact scores for all {matchesToPick} matches</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main betting area */}
            <div className="lg:col-span-2">
              <div className="space-y-4 mb-8">
                {round.matches.map((match: any, idx: number) => (
                  <div key={match.id} className="animate-fade-in-up" style={{ animationDelay: `${idx * 50}ms` }}>
                    <MatchPicker
                      match={match}
                      onPick={handlePick}
                      selected={currentPicks.find((p) => p.match_id === match.id)}
                    />
                  </div>
                ))}
              </div>

              {/* Add to cart section */}
              {currentPicksCount === matchesToPick && (
                <Card className="p-6 border-primary/30 bg-primary/5 animate-fade-in-up">
                  <h3 className="font-semibold mb-4">Add Selection to Cart</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-muted mb-2 block">Number of Tickets</label>
                      <Input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                        className="bg-card/50 border-border transition-smooth"
                        min="1"
                        max="1000"
                      />
                      <p className="text-xs text-muted mt-2">${(quantity * 10).toFixed(2)} total</p>
                    </div>
                    <Button
                      onClick={handleAddToCart}
                      className="w-full bg-success hover:bg-success/90 text-background transition-smooth"
                    >
                      Add {quantity} Ticket{quantity !== 1 ? "s" : ""} to Cart
                    </Button>
                  </div>
                </Card>
              )}
            </div>

            {/* Cart sidebar */}
            <div className="animate-fade-in">
              <Cart
                items={cartItems}
                onRemove={handleRemoveFromCart}
                onCheckout={handleCheckout}
                userBalance={userData?.internal_balance || 0}
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
