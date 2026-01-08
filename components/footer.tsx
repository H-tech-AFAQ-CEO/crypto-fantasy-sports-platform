import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg text-primary mb-4">
              <div className="w-6 h-6 bg-primary rounded-lg flex items-center justify-center text-background font-bold text-sm">
                E
              </div>
              EasyPicks
            </div>
            <p className="text-sm text-muted">Transparent crypto fantasy sports on Base chain</p>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Product</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link href="/play" className="hover:text-primary">
                  Play
                </Link>
              </li>
              <li>
                <Link href="/bets" className="hover:text-primary">
                  All Bets
                </Link>
              </li>
              <li>
                <Link href="/prizes" className="hover:text-primary">
                  Prizes
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Community</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <a href="#" className="hover:text-primary">
                  Discord
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary">
                  Telegram
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Legal</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link href="/privacy" className="hover:text-primary">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8">
          <p className="text-sm text-muted text-center">
            © {new Date().getFullYear()} EasyPicks. Built on Base. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
