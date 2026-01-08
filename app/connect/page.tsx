"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ConnectButton } from "@/components/wallet/connect-button"

export default function ConnectPage() {
  const [address, setAddress] = useState<string | null>(null)
  const router = useRouter()

  const handleConnect = (walletAddress: string) => {
    setAddress(walletAddress)
    // Store in localStorage for client-side reference
    localStorage.setItem("connected_wallet", walletAddress)
    // Redirect to deposit
    setTimeout(() => router.push("/deposit"), 1000)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-background to-card/50">
        <div className="max-w-2xl mx-auto px-4 py-20">
          <Card className="p-8 border-border">
            <h1 className="text-3xl font-bold mb-2">Connect Your Wallet</h1>
            <p className="text-muted mb-8">Connect to Base chain with your Web3 wallet to get started</p>

            <div className="mb-8">
              <ConnectButton onConnect={handleConnect} />
            </div>

            <div className="space-y-6">
              <div className="pt-6 border-t border-border">
                <h2 className="text-lg font-semibold mb-4">Supported Wallets</h2>
                <ul className="text-sm text-muted space-y-2 list-disc list-inside">
                  <li>MetaMask</li>
                  <li>WalletConnect v2</li>
                  <li>Coinbase Wallet</li>
                  <li>Any Web3 wallet supporting Base chain</li>
                </ul>
              </div>

              <div className="pt-6 border-t border-border">
                <h2 className="text-lg font-semibold mb-4">Need a wallet?</h2>
                <p className="text-sm text-muted mb-4">
                  Create one using MetaMask, Coinbase Wallet, or any Web3 wallet that supports Base chain.
                </p>
                <a
                  href="https://base.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-light transition inline-flex items-center gap-2"
                >
                  Learn about Base Chain →
                </a>
              </div>

              <div className="pt-6 border-t border-border bg-primary/5 rounded-lg p-4">
                <h3 className="font-semibold text-primary mb-2">Network Requirements</h3>
                <p className="text-sm text-muted">Make sure your wallet is set to Base network before connecting.</p>
              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  )
}
