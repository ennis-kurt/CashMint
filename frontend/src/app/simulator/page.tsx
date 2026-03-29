'use client';
import React, { useState } from 'react';

export default function Simulator() {
  const [expense, setExpense] = useState("400");
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // In a real app we'd use environment variables for the API base
  const BACKEND_URL = 'http://localhost:8001';

  const handleSimulate = async () => {
    if (!expense) return;
    setLoading(true);
    
    try {
      const response = await fetch(`${BACKEND_URL}/api/v1/simulate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ new_expense: parseFloat(expense) }),
      });
      
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Simulation failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header>
        <h1>Simulator</h1>
        <p>Test financial scenarios before you make decisions.</p>
      </header>

      <div className="grid-2">
        <div className="card">
          <h2 style={{ fontSize: "1.25rem", marginBottom: "1.5rem" }}>Scenario Inputs</h2>
          
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 500 }}>What if I add a new monthly expense?</label>
            <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", padding: "0.5rem", width: "100%", maxWidth: "300px" }}>
              <span style={{ marginRight: "0.5rem", color: "var(--text-secondary)" }}>$</span>
              <input 
                type="number" 
                value={expense}
                onChange={(e) => setExpense(e.target.value)}
                style={{ border: "none", outline: "none", width: "100%", fontSize: "1rem" }} 
              />
              <span style={{ marginLeft: "0.5rem", color: "var(--text-secondary)", fontSize: "0.875rem" }}>/ mo</span>
            </div>
          </div>

          <button 
            className="btn btn-primary" 
            style={{ marginTop: "1rem" }}
            onClick={handleSimulate}
            disabled={loading}
          >
            {loading ? "Simulating..." : "Run Simulation"}
          </button>
        </div>

        <div className="card" style={{ backgroundColor: "var(--bg-app)", border: "1px solid var(--semantic-warning)", opacity: results ? 1 : 0.5 }}>
          <h2 style={{ fontSize: "1.125rem", color: "var(--semantic-warning)", marginBottom: "1rem" }}>Simulation Results</h2>
          
          {!results ? (
            <p style={{ color: "var(--text-secondary)" }}>Enter an expense amount and click "Run Simulation" to see the projected impact on your monthly surplus.</p>
          ) : (
            <>
              <p style={{ marginBottom: "1.5rem", fontWeight: 500 }}>{results.message}</p>
              
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "0.5rem 0", color: "var(--text-secondary)" }}>Projected Monthly Surplus</td>
                    <td style={{ padding: "0.5rem 0", textAlign: "right" }}><s>${results.original_surplus}</s> → <b style={{ color: "var(--semantic-danger)" }}>${results.simulated_surplus}</b></td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "0.5rem 0", color: "var(--text-secondary)" }}>Safe-to-Spend Weekly</td>
                    <td style={{ padding: "0.5rem 0", textAlign: "right" }}><s>$120</s> → <b>$18</b></td>
                  </tr>
                  <tr>
                    <td style={{ padding: "0.5rem 0", color: "var(--text-secondary)" }}>Overdraft Risk Date</td>
                    <td style={{ padding: "0.5rem 0", textAlign: "right", color: "var(--semantic-warning)" }}>Elevated</td>
                  </tr>
                </tbody>
              </table>
              <p style={{ marginTop: "1.5rem", fontSize: "0.875rem", color: "var(--text-secondary)" }}>*Assumes zero changes to current variable spending velocity.</p>
            </>
          )}
        </div>
      </div>
    </>
  );
}
