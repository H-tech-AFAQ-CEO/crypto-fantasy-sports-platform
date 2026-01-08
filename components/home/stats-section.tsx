export function StatsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-y border-border">
      <div className="grid md:grid-cols-3 gap-8 text-center">
        <div>
          <div className="text-4xl font-bold text-primary mb-2">90%</div>
          <p className="text-muted">Prize Payout Rate</p>
        </div>
        <div>
          <div className="text-4xl font-bold text-primary mb-2">$10</div>
          <p className="text-muted">Min Entry & Withdrawal</p>
        </div>
        <div>
          <div className="text-4xl font-bold text-primary mb-2">60</div>
          <p className="text-muted">Max Points per Ticket</p>
        </div>
      </div>
    </section>
  )
}
