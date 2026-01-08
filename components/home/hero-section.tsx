import Link from "next/link"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Predict Scores, Win USDC on Base</h1>
          <p className="text-lg text-muted mb-8 max-w-xl">
            Pick exact scores for 6 weekly football matches. Fast, transparent, and fully on-chain. No intermediaries.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/connect">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-background font-semibold"
              >
                Connect Wallet & Play
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
        <div className="bg-gradient-to-br from-primary/20 to-success/20 rounded-2xl p-8 h-80 flex items-center justify-center border border-primary/20">
          <div className="text-center">
            <div className="text-6xl font-bold text-primary mb-4">$10</div>
            <p className="text-muted">Per Ticket</p>
            <div className="mt-8 space-y-2 text-sm text-muted">
              <p>Buy multiple tickets</p>
              <p>Same or different picks</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
