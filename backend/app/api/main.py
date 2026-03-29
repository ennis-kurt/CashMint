from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uuid

# In a real app, rely on schemas, but using simple dictionaries here for MVP speed.
from ..db.schemas import DashboardSummaryResponse, SafeToSpendResponse, DebtOptimizerResponse

app = FastAPI(title="Personal Accountant AI API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/v1/dashboard/summary", response_model=DashboardSummaryResponse)
async def get_dashboard_summary():
    """Mock Dashboard Data"""
    return {
        "total_cash": 1250.00,
        "total_debt": 4500.00,
        "net_monthly_cash_flow": 250.00,
        "financial_health_score": 72,
        "safe_to_spend_today": 35.00,
        "safe_to_spend_this_week": 120.00,
        "top_recommendations": [
            {
                "id": str(uuid.uuid4()),
                "category": "debt_optimizer",
                "title": "Shift $50 to Higher Interest Card",
                "rationale": "Card A carries a 24% APY compared to Card B's 18%.",
                "impact_estimate": "+$40 long-term savings",
                "urgency": "high",
                "confidence": 0.95,
                "suggested_action_amount": 50.0
            }
        ]
    }

@app.get("/api/v1/safe-to-spend", response_model=SafeToSpendResponse)
async def get_safe_to_spend():
    return {
        "remaining_discretionary": 120.0,
        "current_pace": "tight",
        "projected_depletion_date": "2023-11-04",
        "guidance": "At your current pace, that may run out by Thursday. Skipping takeout tonight would help protect your buffer."
    }

@app.post("/api/v1/simulate")
async def run_simulation(payload: dict):
    # Dummy simulation
    return {
        "status": "success",
        "original_surplus": 430,
        "simulated_surplus": 65,
        "message": "This appears affordable based on your recent income and expenses, but it would reduce your projected monthly surplus from $430 to $65 and materially weaken your cash buffer."
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.api.main:app", host="0.0.0.0", port=8000, reload=True)
