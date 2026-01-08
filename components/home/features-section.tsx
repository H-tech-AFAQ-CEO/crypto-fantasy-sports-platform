import { BarChart3, Lock, Users, Zap } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Lock,
      title: "Secure & Transparent",
      description: "Real wallet connection, verifiable on-chain deposits, public bet history",
    },
    {
      icon: Zap,
      title: "Fast Predictions",
      description: "Pick exact scores for 6 matches in seconds. Confirm your picks and buy multiple tickets",
    },
    {
      icon: BarChart3,
      title: "Smart Scoring",
      description: "Admin-configured points system. Fair prize distribution with guaranteed payouts",
    },
    {
      icon: Users,
      title: "Referral Rewards",
      description: "Earn bonuses by referring friends. Track your earnings in the dashboard",
    },
  ]

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">Why Choose EasyPicks?</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {features.map((feature, i) => {
          const Icon = feature.icon
          return (
            <div key={i} className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition">
              <Icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted">{feature.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
