'use client';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // In a real app we'd use environment variables for the API base
  const BACKEND_URL = 'http://localhost:8001';

  useEffect(() => {
    fetch(`${BACKEND_URL}/api/v1/dashboard/summary`)
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch dashboard data:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ padding: "2rem" }}>
        <h2>Analyzing your 90-day history...</h2>
        <p>Syncing structured balances. AI is currently categorizing your history.</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="card" style={{ maxWidth: 500 }}>
        <h3 style={{ color: "var(--semantic-danger)" }}>Connection Error</h3>
        <p>Could not reach the backend AI engine. Make sure FastAPI is running.</p>
      </div>
    );
  }

  return (
    <>
      <header>
        <h1>Welcome back. Here is your financial health.</h1>
        <p>Your primary data is updated as of today.</p>
      </header>

      <div className="grid-3" style={{ marginBottom: "2rem" }}>
        <div className="card">
          <p style={{ color: "var(--text-secondary)", marginBottom: "0.5rem" }}>Safe to Spend (Today)</p>
          <div className="amount-display">${data.safe_to_spend_today.toFixed(2)}</div>
          <p style={{ color: "var(--semantic-success)", fontWeight: 500 }}>Comfortable Pace</p>
        </div>
        
        <div className="card">
          <p style={{ color: "var(--text-secondary)", marginBottom: "0.5rem" }}>Total Cash</p>
          <div className="amount-display">${data.total_cash.toFixed(2)}</div>
          <p>Buffer looks stable this week.</p>
        </div>

        <div className="card" style={{ borderTop: "4px solid var(--semantic-insight)" }}>
          <p style={{ color: "var(--text-secondary)", marginBottom: "0.5rem" }}>Health Score</p>
          <div className="amount-display">{data.financial_health_score}/100</div>
          <p>Up 4 points from last month.</p>
        </div>
      </div>

      <section>
        <h2 style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          Next Best Actions
          <span className="badge insight">AI Computed</span>
        </h2>
        <p style={{ marginBottom: "1rem" }}>Prioritized based on impact and urgency for your current balances.</p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {data.top_recommendations.map((rec: any, idx: number) => (
            <div key={idx} className="card" style={{ position: "relative" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <h3 style={{ color: "var(--semantic-insight)" }}>{rec.title}</h3>
                  <p style={{ marginBottom: "1rem" }}>{rec.rationale}</p>
                  
                  <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                    <strong>Expected Impact:</strong>
                    <span style={{ color: "var(--semantic-success)", fontWeight: 500 }}>{rec.impact_estimate}</span>
                  </div>
                </div>
                <div>
                  <a href="/debt" className="btn btn-primary" style={{ padding: "0.75rem 1.5rem", textDecoration: "none" }}>
                    Execute Strategy
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
