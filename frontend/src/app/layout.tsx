import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Personal Accountant AI',
  description: 'An AI personal accountant for everyday financial health.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="dashboard-layout">
          <aside className="sidebar">
            <div style={{ marginBottom: "2rem", marginTop: "1rem" }}>
              <h1 style={{ fontSize: "1.25rem", margin: 0 }}>CashMint AI</h1>
              <p style={{ fontSize: "0.8rem", color: "var(--text-inverted-muted)", margin: 0 }}>Personal Accountant</p>
            </div>
            
            <nav style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <Link href="/" style={{ color: "white", textDecoration: "none", opacity: 0.9 }}>Dashboard</Link>
              <Link href="/debt" style={{ color: "white", textDecoration: "none", opacity: 0.6 }}>Debt Optimizer</Link>
              <Link href="/subscriptions" style={{ color: "white", textDecoration: "none", opacity: 0.6 }}>Subscriptions</Link>
              <Link href="/simulator" style={{ color: "white", textDecoration: "none", opacity: 0.6 }}>Simulator</Link>
              <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: "1rem 0" }} />
              <Link href="/chat" style={{ color: "var(--semantic-insight)", fontWeight: 600, textDecoration: "none" }}>AI Assistant</Link>
            </nav>

            <div style={{ marginTop: "auto", fontSize: "0.8rem", color: "var(--text-inverted-muted)" }}>
              <p style={{ marginBottom: "0.2rem" }}>Secure & Encrypted</p>
              <p>PII data is masked.</p>
            </div>
          </aside>

          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
