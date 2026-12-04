from datetime import date, datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field

from app.schemas.category_schema import CategoryType


class TransactionCreate(BaseModel):
    category_id: int = Field(gt=0)

    amount: Decimal = Field(
        gt=0,
        max_digits=14,
        decimal_places=2
    )

    description: str | None = Field(
        default=None,
        max_length=255
    )

    date: date

    model_config = ConfigDict(
        str_strip_whitespace=True,
        extra="forbid"
    )


class TransactionUpdate(TransactionCreate):
    pass


class TransactionResponse(BaseModel):
    id: int
    category_id: int
    category_name: str
    category_type: CategoryType
    amount: Decimal
    description: str | None
    date: date
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class PaginatedTransactionsResponse(BaseModel):
    items: list[TransactionResponse]
    total: int
    page: int
    page_size: int
    total_pages: int