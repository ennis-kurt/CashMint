import React from 'react';

export default function DebtOptimizer() {
  return (
    <>
      <header>
        <h1>Debt Optimizer</h1>
        <p>Compare strategies to pay down your balances faster.</p>
      </header>
      
      <div className="card" style={{ marginBottom: "2rem" }}>
        <h3 style={{ color: "var(--semantic-insight)" }}>Connected Balances</h3>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border-subtle)", textAlign: "left" }}>
              <th style={{ padding: "0.5rem" }}>Account</th>
              <th style={{ padding: "0.5rem" }}>Balance</th>
              <th style={{ padding: "0.5rem" }}>APR</th>
              <th style={{ padding: "0.5rem" }}>Min Payment</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
              <td style={{ padding: "0.5rem" }}>Credit Card 3922</td>
              <td style={{ padding: "0.5rem" }}>$4,500.00</td>
              <td style={{ padding: "0.5rem" }}>24.9%</td>
              <td style={{ padding: "0.5rem" }}>$90.00</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
              <td style={{ padding: "0.5rem" }}>Store Card 1149</td>
              <td style={{ padding: "0.5rem" }}>$800.00</td>
              <td style={{ padding: "0.5rem" }}>29.9%</td>
              <td style={{ padding: "0.5rem" }}>$25.00</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 style={{ marginBottom: "1rem" }}>Strategy Comparison</h2>
      <div className="grid-2">
        <div className="card" style={{ borderTop: "4px solid var(--semantic-insight)" }}>
          <h3>Avalanche (Recommended)</h3>
          <p style={{ marginTop: "0.5rem" }}>Focuses on the 29.9% APR store card first to mathematically save the most interest.</p>
          <ul style={{ marginTop: "1rem", color: "var(--text-secondary)", listStyle: "inside" }}>
            <li>Estimated Payoff: 14 Months</li>
            <li>Total Interest: $420</li>
          </ul>
          <button className="btn btn-primary" style={{ marginTop: "1.5rem", width: "100%" }}>Select Avalanche</button>
        </div>

        <div className="card">
          <h3>Snowball</h3>
          <p style={{ marginTop: "0.5rem" }}>Focuses on clearing the $800 balance first for a quick psychological win.</p>
          <ul style={{ marginTop: "1rem", color: "var(--text-secondary)", listStyle: "inside" }}>
            <li>Estimated Payoff: 15 Months</li>
            <li>Total Interest: $510</li>
          </ul>
          <button className="btn btn-outline" style={{ marginTop: "1.5rem", width: "100%" }}>Select Snowball</button>
        </div>
      </div>
    </>
  );
}
