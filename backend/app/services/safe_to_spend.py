from datetime import date
from typing import List

class SafeToSpendEngine:
    def __init__(self, checking_accounts: List[dict], fixed_expenses: float, next_payday: date):
        self.checking_accounts = checking_accounts
        self.fixed_expenses = fixed_expenses
        self.next_payday = next_payday

    def calculate_discretionary(self) -> dict:
        """
        Determines how much can be spent safely before payday.
        """
        total_cash = sum(acc.get("available_balance", 0.0) for acc in self.checking_accounts)
        
        # Buffer rule: Keep $200 absolute minimum
        floor_buffer = 200.0
        
        remaining_discretionary = total_cash - self.fixed_expenses - floor_buffer
        if remaining_discretionary < 0:
            remaining_discretionary = 0.0

        days_until_payday = (self.next_payday - date.today()).days
        if days_until_payday <= 0:
            days_until_payday = 1 # Prevent div by 0

        velocity = remaining_discretionary / days_until_payday
        
        status = "comfortable"
        if remaining_discretionary < 150:
            status = "tight"
        if remaining_discretionary < 50:
            status = "risky"

        return {
            "safe_today": velocity,
            "safe_week": velocity * 7,
            "status": status,
            "total_discretionary_remaining": remaining_discretionary
        }
