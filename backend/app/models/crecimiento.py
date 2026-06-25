from sqlalchemy import String, Integer, Float, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base


class Crecimiento(Base):
    __tablename__ = "crecimiento"

    id_crecimiento: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    id_lote: Mapped[int] = mapped_column(Integer, ForeignKey("lote.id_lote", ondelete="CASCADE"), nullable=False)
    fecha: Mapped[str | None] = mapped_column(String(12), nullable=True)
    medida: Mapped[float | None] = mapped_column(Float, nullable=True)
