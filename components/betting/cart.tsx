"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import type { CartItem } from "@/lib/betting"
import { TICKET_PRICE } from "@/lib/constants"

interface CartProps {
  items: CartItem[]
  onRemove: (itemId: string) => void
  onCheckout: () => void
  userBalance: number
}

export function Cart({ items, onRemove, onCheckout, userBalance }: CartProps) {
  const totalTickets = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalCost = items.reduce((sum, item) => sum + item.total_cost, 0)
  const canCheckout = userBalance >= totalCost && items.length > 0

  return (
    <Card className="p-6 border-border sticky top-20 transition-smooth">
      <h3 className="text-lg font-semibold mb-4">Cart</h3>

      {items.length === 0 ? (
        <p className="text-sm text-muted text-center py-8 animate-fade-in">Add picks to your cart to get started</p>
      ) : (
        <>
          <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="flex justify-between items-start p-3 bg-card/50 rounded-lg border border-border transition-smooth hover:border-primary/50 animate-fade-in-up"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="flex-1">
                  <p className="text-xs text-muted mb-1">
                    {item.quantity} ticket{item.quantity !== 1 ? "s" : ""} × {TICKET_PRICE} USDC
                  </p>
                  <p className="text-sm font-semibold">${item.total_cost.toFixed(2)}</p>
                </div>
                <button
                  onClick={() => onRemove(item.id)}
                  className="text-destructive hover:text-destructive/80 ml-2 transition-smooth"
                  title="Remove from cart"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-4 mb-4">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-muted">Total Tickets:</span>
              <span className="font-semibold">{totalTickets}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="text-sm text-muted">Total Cost:</span>
              <span className="text-lg font-bold text-primary">${totalCost.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-muted">Your Balance:</span>
              <span
                className={userBalance >= totalCost ? "text-success font-semibold" : "text-destructive font-semibold"}
              >
                ${userBalance.toFixed(2)}
              </span>
            </div>
          </div>

          {!canCheckout && (
            <div className="text-xs text-destructive bg-destructive/10 border border-destructive/20 rounded p-2 mb-4 animate-fade-in">
              {items.length > 0 && userBalance < totalCost ? "Insufficient balance" : "Add picks to continue"}
            </div>
          )}

          <Button
            onClick={onCheckout}
            disabled={!canCheckout}
            className="w-full bg-primary hover:bg-primary-dark text-background disabled:opacity-50 transition-smooth"
          >
            Confirm & Pay
          </Button>
        </>
      )}
    </Card>
  )
}
