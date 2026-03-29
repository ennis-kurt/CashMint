from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import date, datetime
from enum import Enum

# Enums
class AccountType(str, Enum):
    CHECKING = "checking"
    SAVINGS = "savings"
    CREDIT = "credit"
    LOAN = "loan"

class UrgencyLevel(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"

class RecommendationCategory(str, Enum):
    CASH_FLOW = "cash_flow"
    DEBT_OPTIMIZER = "debt_optimizer"
    SUBSCRIPTION = "subscription"
    RISK_ALERT = "risk_alert"

# Base Financial Models (Raw Data)
class AccountBase(BaseModel):
    id: str
    user_id: str
    masked_name: str
    type: AccountType
    current_balance: float
    available_balance: float
    credit_limit: Optional[float] = None
    apr: Optional[float] = None
    minimum_payment: Optional[float] = None
    due_date: Optional[int] = None # Day of month

class TransactionBase(BaseModel):
    id: str
    account_id: str
    date: date
    amount: float
    raw_description: str
    merchant_name: str
    is_recurring: bool = False
    is_pending: bool = False
    category: str

# Sanitized AI Models
class SanitizedTransactionForAI(BaseModel):
    tx_id: str
    date: str
    amount: float
    sanitized_merchant: str
    category: str
    is_recurring: bool

class SanitizedAccountSummaryForAI(BaseModel):
    account_id: str
    type: str
    balance: float
    utilization_percentage: Optional[float] = None

# Recommendation Schema (Output from AI or Deterministic Logic)
class Recommendation(BaseModel):
    id: str
    category: RecommendationCategory
    title: str
    rationale: str
    impact_estimate: str
    urgency: UrgencyLevel
    confidence: float
    suggested_action_amount: Optional[float] = None

class DashboardSummaryResponse(BaseModel):
    total_cash: float
    total_debt: float
    net_monthly_cash_flow: float
    financial_health_score: int
    safe_to_spend_today: float
    safe_to_spend_this_week: float
    top_recommendations: List[Recommendation]

class SafeToSpendResponse(BaseModel):
    remaining_discretionary: float
    current_pace: str # e.g., "comfortable", "tight", "risky"
    projected_depletion_date: Optional[date] = None
    guidance: str

class DebtStrategy(BaseModel):
    strategy_name: str
    description: str
    projected_payoff_months: int
    projected_total_interest: float
    monthly_allocation: dict # map of account_id to payment amount

class DebtOptimizerResponse(BaseModel):
    recommended_strategy: str
    strategies: List[DebtStrategy]
