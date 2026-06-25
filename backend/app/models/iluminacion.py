from sqlalchemy import String, Integer, Float, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base


class Iluminacion(Base):
    __tablename__ = "iluminacion"

    id_iluminacion: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    id_lote: Mapped[int] = mapped_column(Integer, ForeignKey("lote.id_lote", ondelete="CASCADE"), nullable=False)
    fecha: Mapped[str | None] = mapped_column(String(12), nullable=True)
    hora: Mapped[str | None] = mapped_column(String(12), nullable=True)
    situacion: Mapped[str | None] = mapped_column(String(30), nullable=True)
    iluminacion: Mapped[float | None] = mapped_column(Float, nullable=True)
