"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Wallet } from "lucide-react"

interface ConnectButtonProps {
  onConnect?: (address: string) => void
}

export function ConnectButton({ onConnect }: ConnectButtonProps) {
  const [address, setAddress] = useState<string | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)

  useEffect(() => {
    // Check if already connected
    checkConnection()
  }, [])

  const checkConnection = async () => {
    if (typeof window === "undefined" || !window.ethereum) return

    try {
      const accounts = await window.ethereum.request({
        method: "eth_accounts",
      })
      if (accounts.length > 0) {
        const addr = accounts[0]
        setAddress(addr)
        onConnect?.(addr)
      }
    } catch (error) {
      console.error("Error checking connection:", error)
    }
  }

  const handleConnect = async () => {
    if (typeof window === "undefined" || !window.ethereum) {
      alert("Please install a Web3 wallet")
      return
    }

    setIsConnecting(true)
    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      })

      if (accounts.length > 0) {
        const addr = accounts[0]
        setAddress(addr)
        onConnect?.(addr)

        // Login/register user on backend
        const response = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ walletAddress: addr }),
        })

        if (!response.ok) throw new Error("Login failed")
      }
    } catch (error) {
      console.error("Connection error:", error)
      alert("Failed to connect wallet")
    } finally {
      setIsConnecting(false)
    }
  }

  if (address) {
    return (
      <Button variant="outline" disabled size="sm">
        <Wallet className="w-4 h-4 mr-2" />
        {address.slice(0, 6)}...{address.slice(-4)}
      </Button>
    )
  }

  return (
    <Button
      onClick={handleConnect}
      disabled={isConnecting}
      size="sm"
      className="bg-primary hover:bg-primary-dark text-background"
    >
      {isConnecting ? "Connecting..." : "Connect Wallet"}
    </Button>
  )
}
