import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="bg-gradient-to-r from-primary/20 to-success/20 border border-primary/30 rounded-2xl p-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Make Your Picks?</h2>
        <p className="text-lg text-muted mb-8 max-w-2xl mx-auto">
          Join hundreds of players predicting scores and winning prizes on Base chain
        </p>
        <Link href="/connect">
          <Button size="lg" className="bg-primary hover:bg-primary-dark text-background font-semibold">
            Start Playing Now
          </Button>
        </Link>
      </div>
    </section>
  )
}
