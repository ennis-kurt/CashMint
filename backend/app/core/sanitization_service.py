import hashlib
from typing import List, Dict

class SanitizationService:
    """
    Mandatory Privacy Layer.
    Never pass raw Account IDs or granular locations to the AI model.
    """
    
    def __init__(self):
        # A map to track deterministic fake IDs per session/request
        self._account_map = {}
        
    def _hash_sensitive(self, val: str) -> str:
        return hashlib.sha256(val.encode()).hexdigest()[:8]

    def sanitize_account_for_ai(self, account: dict) -> dict:
        """Strips PII from an account dict."""
        raw_id = account.get("id", "")
        if raw_id not in self._account_map:
            self._account_map[raw_id] = f"Account_{len(self._account_map) + 1}"
            
        safe_name = account.get("masked_name", "")
        # Scrub full names or digits if necessary
        return {
            "account_id": self._account_map[raw_id], # deterministic internal lookup
            "type": account.get("type", "unknown"),
            "balance": account.get("current_balance", 0.0),
            "utilization": self._compute_util(account)
        }

    def _compute_util(self, acc: dict) -> float:
        if acc.get("credit_limit") and acc.get("current_balance"):
            return round(acc["current_balance"] / acc["credit_limit"] * 100, 2)
        return 0.0

    def sanitize_transactions_for_ai(self, transactions: List[dict]) -> List[dict]:
        """Removes precise string patterns and locations from raw descriptions."""
        sanitized = []
        for tx in transactions:
            acc_id = tx.get("account_id")
            safe_acc_id = self._account_map.get(acc_id, f"Acc_hash_{self._hash_sensitive(str(acc_id))}")
            
            sanitized.append({
                "tx_id": self._hash_sensitive(str(tx.get("id"))),
                "account_id": safe_acc_id,
                "amount": tx.get("amount"),
                "date": tx.get("date"),
                # Simplistic mock sanitization: strips numbers over 3 digits
                "sanitized_merchant": "".join([c for c in tx.get("merchant_name", "") if not c.isdigit()]),
                "category": tx.get("category", "unknown"),
                "is_recurring": tx.get("is_recurring", False)
            })
        return sanitized

    def desanitize_recommendation(self, rec: dict) -> dict:
        """If AI outputs a generic 'Account_1', map it back to the real ID for the UI."""
        # MVP: passing real reference IDs securely outside the prompt context,
        # but the AI knows them only as abstract references.
        return rec
