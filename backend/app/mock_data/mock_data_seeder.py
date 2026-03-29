import json
from datetime import date, timedelta
import random
import uuid

def generate_mock_user(persona_type: str):
    """Generates a structured mock payload matching Personal Accountant MVP schemas."""
    user_id = str(uuid.uuid4())
    accounts = []
    transactions = []
    today = date.today()

    def make_checking():
        base = {"id": str(uuid.uuid4()), "user_id": user_id, "type": "checking", "masked_name": "Checking Account X", "current_balance": 1250.0, "available_balance": 1200.0}
        return base
        
    def make_credit(balance, limit, apr):
        return {"id": str(uuid.uuid4()), "user_id": user_id, "type": "credit", "masked_name": f"Credit Card {random.randint(1000, 9999)}", "current_balance": balance, "available_balance": limit - balance, "credit_limit": limit, "apr": apr, "minimum_payment": balance * 0.02, "due_date": 15}

    if persona_type == "paycheck_to_paycheck":
        acc = make_checking()
        acc["current_balance"] = 150.00
        accounts.append(acc)
        # Adds many small expenses
        for i in range(20):
            transactions.append({
                "id": str(uuid.uuid4()),
                "account_id": acc["id"],
                "date": str(today - timedelta(days=i)),
                "amount": -round(random.uniform(10, 50), 2),
                "merchant_name": "Local Deli",
                "category": "dining",
                "is_recurring": False,
                "is_pending": False,
                "raw_description": "Purchase at Local Deli"
            })
    
    elif persona_type == "high_debt":
        accounts.append(make_checking())
        accounts.append(make_credit(balance=4500, limit=5000, apr=0.24))
        accounts.append(make_credit(balance=800, limit=1000, apr=0.18))
        accounts.append(make_credit(balance=12000, limit=15000, apr=0.20))
        
    elif persona_type == "subscription_leakage":
        acc = make_checking()
        acc["current_balance"] = 4000.00
        accounts.append(acc)
        for i in range(1, 6):
            transactions.append({
                "id": str(uuid.uuid4()),
                "account_id": acc["id"],
                "date": str(today - timedelta(days=i*5)),
                "amount": -round(random.uniform(9, 29), 2),
                "merchant_name": f"Subscription Service {i}",
                "category": "entertainment",
                "is_recurring": True,
                "is_pending": False,
                "raw_description": f"recurring charge {i}"
            })

    return {"user_id": user_id, "persona": persona_type, "accounts": accounts, "transactions": transactions}

def build_seed_database():
    personas = [
        "paycheck_to_paycheck",
        "high_debt",
        "subscription_leakage",
        "safe_buffer_high_spending",
        "recent_graduate_loans"
    ]
    # Replicate to reach 10
    personas.extend(personas)
    
    db_state = {"users": [generate_mock_user(p) for p in personas]}
    return db_state

if __name__ == "__main__":
    import os
    parent_dir = os.path.dirname(os.path.abspath(__file__))
    file_path = os.path.join(parent_dir, "db.json")
    with open(file_path, "w") as f:
        json.dump(build_seed_database(), f, indent=2)
    print(f"Mock database generated at {file_path}")
