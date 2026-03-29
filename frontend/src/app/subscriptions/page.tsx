import React from 'react';

export default function Subscriptions() {
  return (
    <>
      <header>
        <h1>Subscriptions</h1>
        <p>Review recurring charges and detect price hikes.</p>
      </header>

      <div className="grid-3" style={{ marginBottom: "2rem" }}>
        <div className="card">
          <p style={{ color: "var(--text-secondary)", marginBottom: "0.5rem" }}>Total Monthly Charges</p>
          <div className="amount-display">$145.00</div>
          <p>Across 8 active subscriptions</p>
        </div>
        
        <div className="card" style={{ borderTop: "4px solid var(--semantic-danger)" }}>
          <p style={{ color: "var(--text-secondary)", marginBottom: "0.5rem" }}>Suspected Leakage</p>
          <div className="amount-display" style={{ color: "var(--semantic-danger)" }}>$42.00</div>
          <p>Potentially unused or duplicate charges</p>
        </div>
      </div>

      <h2 style={{ marginBottom: "1rem" }}>Active Charges</h2>
      <div className="card">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border-subtle)", textAlign: "left" }}>
              <th style={{ padding: "0.75rem" }}>Merchant</th>
              <th style={{ padding: "0.75rem" }}>Cost / Mo</th>
              <th style={{ padding: "0.75rem" }}>AI Assessment</th>
              <th style={{ padding: "0.75rem" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
              <td style={{ padding: "0.75rem" }}>Streaming Service Plus</td>
              <td style={{ padding: "0.75rem" }}>$22.00</td>
              <td style={{ padding: "0.75rem" }}><span className="badge danger">Price increased 10%</span></td>
              <td style={{ padding: "0.75rem" }}><button className="btn btn-outline" style={{ padding: "0.25rem 0.5rem", fontSize: "0.75rem" }}>Draft Cancel Email</button></td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
              <td style={{ padding: "0.75rem" }}>Cloud Storage Pro</td>
              <td style={{ padding: "0.75rem" }}>$10.00</td>
              <td style={{ padding: "0.75rem" }}><span className="badge insight">Stable</span></td>
              <td style={{ padding: "0.75rem" }}>-</td>
            </tr>
            <tr>
              <td style={{ padding: "0.75rem" }}>Fitness App Annual</td>
              <td style={{ padding: "0.75rem" }}>$99.00 / yr</td>
              <td style={{ padding: "0.75rem" }}><span className="badge warning">Renews in 14 days</span></td>
              <td style={{ padding: "0.75rem" }}><button className="btn btn-outline" style={{ padding: "0.25rem 0.5rem", fontSize: "0.75rem" }}>Review Help Page</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
