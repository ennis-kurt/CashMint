'use client';
import React, { useState } from 'react';

export default function Chat() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'I am your Personal Accountant AI. Based on your current 90-day history, I can simulate expenses, explain anomalies, and plan debt payments. How can I map your cash flow today?' }
  ]);
  const [inputStr, setInputStr] = useState('');

  const handleSend = () => {
    if (!inputStr.trim()) return;
    const newMsgs = [...messages, { role: 'user', text: inputStr }];
    setMessages(newMsgs);
    setInputStr('');
    
    // Simulate typing delay 
    setTimeout(() => {
      setMessages([...newMsgs, { role: 'assistant', text: 'This feature will connect directly to the /api/v1/chat endpoint in Phase 2 of the production build! Your context will be passed safely through the Sanitization engine first.' }]);
    }, 800);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 4rem)", paddingBottom: "2rem" }}>
      <header style={{ marginBottom: "1rem" }}>
        <h1>AI Assistant</h1>
        <p>Grounded entirely in your mathematical transaction history.</p>
      </header>

      <div className="card" style={{ flexGrow: 1, display: "flex", flexDirection: "column", padding: "1.5rem" }}>
        <div style={{ flexGrow: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1rem" }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{ alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: "80%" }}>
              <div style={{
                backgroundColor: msg.role === 'user' ? "var(--semantic-insight)" : "var(--bg-app)",
                color: msg.role === 'user' ? "white" : "var(--text-primary)",
                padding: "0.75rem 1rem",
                borderRadius: "var(--radius-lg)",
                borderBottomRightRadius: msg.role === 'user' ? "4px" : "var(--radius-lg)",
                borderBottomLeftRadius: msg.role === 'assistant' ? "4px" : "var(--radius-lg)",
                fontSize: "0.95rem",
                lineHeight: 1.5
              }}>
                {msg.text}
              </div>
              <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "0.25rem", textAlign: msg.role === 'user' ? "right" : "left" }}>
                {msg.role === 'user' ? 'You' : 'CashMint AI'}
              </p>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: "0.5rem", marginTop: "auto" }}>
          <input 
            type="text" 
            placeholder="E.g., Which subscription increased in price last month?" 
            value={inputStr}
            onChange={(e) => setInputStr(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            style={{ flexGrow: 1, padding: "0.75rem", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)", fontSize: "0.95rem" }}
          />
          <button className="btn btn-primary" onClick={handleSend} style={{ padding: "0.75rem 1.5rem" }}>Submit Data Query</button>
        </div>
      </div>
    </div>
  );
}
