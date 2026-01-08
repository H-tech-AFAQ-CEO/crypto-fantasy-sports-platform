import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-background to-card/50">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <h1 className="text-4xl font-bold mb-12">About EasyPicks</h1>

          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted leading-relaxed">
                EasyPicks brings transparency and simplicity to fantasy sports betting on blockchain. We believe in fair
                play, full transparency, and crypto-native experiences. No hidden fees, no intermediaries—just you, your
                predictions, and the blockchain.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Core Values</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="p-6 border-border">
                  <h3 className="font-semibold text-primary mb-2">Easy</h3>
                  <p className="text-sm text-muted">Quick and intuitive gameplay. Pick scores and win.</p>
                </Card>
                <Card className="p-6 border-border">
                  <h3 className="font-semibold text-success mb-2">Secure</h3>
                  <p className="text-sm text-muted">
                    Real wallet connection, public transparency, internal balance system.
                  </p>
                </Card>
                <Card className="p-6 border-border">
                  <h3 className="font-semibold text-primary-light mb-2">Transparent</h3>
                  <p className="text-sm text-muted">
                    All bets public, full prize distributions visible, verifiable on-chain.
                  </p>
                </Card>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Roadmap</h2>
              <div className="space-y-4">
                <div className="border-l-2 border-primary pl-4 py-2">
                  <h3 className="font-semibold">MVP Launch</h3>
                  <p className="text-sm text-muted">Single weekly vault, football/soccer focus, Base chain</p>
                </div>
                <div className="border-l-2 border-primary/50 pl-4 py-2">
                  <h3 className="font-semibold">Multi-Vault</h3>
                  <p className="text-sm text-muted">Different sports, special events, higher stakes tiers</p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4 py-2">
                  <h3 className="font-semibold">Governance</h3>
                  <p className="text-sm text-muted">DAO transition, community voting on features</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Community</h2>
              <p className="text-muted mb-4">
                Join our community on Discord, Twitter, and Telegram for updates, discussions, and contests.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-primary hover:text-primary-light">
                  Discord
                </a>
                <a href="#" className="text-primary hover:text-primary-light">
                  Twitter
                </a>
                <a href="#" className="text-primary hover:text-primary-light">
                  Telegram
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
