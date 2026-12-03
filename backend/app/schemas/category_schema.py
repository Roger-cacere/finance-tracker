from datetime import datetime
from enum import StrEnum

from pydantic import BaseModel, ConfigDict, Field


class CategoryType(StrEnum):
    INCOME = "income"
    EXPENSE = "expense"


class CategoryCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    type: CategoryType

    model_config = ConfigDict(str_strip_whitespace=True)


class CategoryUpdate(BaseModel):
    name: str = Field(min_length=2, max_length=100)

    model_config = ConfigDict(
        str_strip_whitespace=True,
        extra="forbid"
    )


class CategoryResponse(BaseModel):
    id: int
    name: str
    type: CategoryType
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)