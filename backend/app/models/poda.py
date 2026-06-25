from sqlalchemy import String, Integer, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base


class Poda(Base):
    __tablename__ = "poda"

    id_poda: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    id_lote: Mapped[int] = mapped_column(Integer, ForeignKey("lote.id_lote", ondelete="CASCADE"), nullable=False)
    fecha: Mapped[str | None] = mapped_column(String(12), nullable=True)
