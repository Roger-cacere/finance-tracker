from decimal import Decimal

from pydantic import BaseModel


class DashboardSummary(BaseModel):
    total_income: Decimal
    total_expenses: Decimal
    balance: Decimal
    transaction_count: int


class CategoryExpenseSummary(BaseModel):
    category_id: int
    category_name: str
    total_amount: Decimal
    transaction_count: int


class MonthlySummary(BaseModel):
    year: int
    month: int
    total_income: Decimal
    total_expenses: Decimal
    balance: Decimal