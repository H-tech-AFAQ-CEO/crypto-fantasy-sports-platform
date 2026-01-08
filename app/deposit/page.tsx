"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"

export default function DepositPage() {
  const [qrCode, setQrCode] = useState<string | null>(null)
  const [treasuryAddress, setTreasuryAddress] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetchQRCode()
  }, [])

  const fetchQRCode = async () => {
    try {
      const response = await fetch("/api/deposits/get-qr")
      const data = await response.json()
      setQrCode(data.qrCode)
      setTreasuryAddress(data.address)
    } catch (error) {
      console.error("Error fetching QR code:", error)
    }
  }

  const handleCopyAddress = () => {
    if (treasuryAddress) {
      navigator.clipboard.writeText(treasuryAddress)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-background to-card/50">
        <div className="max-w-2xl mx-auto px-4 py-20">
          <h1 className="text-4xl font-bold mb-2">Deposit USDC</h1>
          <p className="text-muted mb-12">Send USDC to the address below. Your balance updates automatically.</p>

          <div className="grid gap-8">
            {/* QR Code Section */}
            <Card className="p-8 border-border text-center">
              <h2 className="text-lg font-semibold mb-6">Scan to Deposit</h2>
              {qrCode && (
                <div className="flex justify-center mb-6">
                  <img
                    src={qrCode || "/placeholder.svg"}
                    alt="Treasury wallet QR code"
                    className="w-64 h-64 border-4 border-primary/20 rounded-lg"
                  />
                </div>
              )}
              {treasuryAddress && (
                <div>
                  <p className="text-xs text-muted mb-3">Treasury Address</p>
                  <div className="bg-card/50 rounded-lg p-4 break-all font-mono text-sm mb-4 border border-border">
                    {treasuryAddress}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopyAddress}
                    className="bg-transparent hover:bg-primary/10"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy Address
                      </>
                    )}
                  </Button>
                </div>
              )}
            </Card>

            {/* Instructions */}
            <Card className="p-6 border-border">
              <h3 className="font-semibold mb-4">How to Deposit</h3>
              <ol className="space-y-3 text-sm text-muted list-decimal list-inside">
                <li>Send any amount of USDC to the address above</li>
                <li>Ensure you're on the Base network</li>
                <li>Your balance updates automatically once confirmed</li>
                <li>Minimum deposit: $10</li>
              </ol>
            </Card>

            {/* Info */}
            <Card className="p-6 border-border bg-success/5 border-success/20">
              <h3 className="font-semibold text-success mb-2">Network Info</h3>
              <p className="text-sm text-muted">Only send USDC on Base chain. Other networks or tokens will be lost.</p>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
