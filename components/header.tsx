"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-background font-bold">
              E
            </div>
            EasyPicks
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/bets" className="text-sm hover:text-primary transition">
              All Bets
            </Link>
            <Link href="/prizes" className="text-sm hover:text-primary transition">
              Prize Credits
            </Link>
            <Link href="/withdrawals" className="text-sm hover:text-primary transition">
              Withdrawals
            </Link>
            <Link href="/about" className="text-sm hover:text-primary transition">
              About
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Dashboard
              </Button>
            </Link>
            <Link href="/connect">
              <Button size="sm" className="bg-primary hover:bg-primary-dark">
                Connect Wallet
              </Button>
            </Link>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link href="/bets" className="block text-sm hover:text-primary py-2">
              All Bets
            </Link>
            <Link href="/prizes" className="block text-sm hover:text-primary py-2">
              Prize Credits
            </Link>
            <Link href="/withdrawals" className="block text-sm hover:text-primary py-2">
              Withdrawals
            </Link>
            <Link href="/about" className="block text-sm hover:text-primary py-2">
              About
            </Link>
            <div className="flex gap-2 pt-4">
              <Link href="/dashboard" className="flex-1">
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Dashboard
                </Button>
              </Link>
              <Link href="/connect" className="flex-1">
                <Button size="sm" className="w-full bg-primary hover:bg-primary-dark">
                  Connect
                </Button>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
