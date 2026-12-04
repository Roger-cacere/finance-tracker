from datetime import date, datetime
from decimal import Decimal

from sqlalchemy import (
    String,
    Date,
    DateTime,
    Numeric,
    ForeignKey,
    ForeignKeyConstraint,
    Index,
    CheckConstraint,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.database_connection import Base


class Transaction(Base):
    __tablename__ = "transactions"

    __table_args__ = (
    CheckConstraint(
        "amount > 0",
        name="check_positive_amount",
    ),

    ForeignKeyConstraint(
        ["category_id", "user_id"],
        ["categories.id", "categories.user_id"],
        name="fk_transaction_category_owner",
    ),

    Index(
        "ix_transactions_user_date_id",
        "user_id",
        "date",
        "id",
    ),

    Index(
        "ix_transactions_user_category",
        "user_id",
        "category_id",
    ),
)

    id: Mapped[int] = mapped_column(
        primary_key=True
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False
    )

    category_id: Mapped[int] = mapped_column(
        nullable=False
    )

    amount: Mapped[Decimal] = mapped_column(
        Numeric(14, 2),
        nullable=False
    )

    description: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True
    )

    date: Mapped[date] = mapped_column(
        Date,
        nullable=False
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )