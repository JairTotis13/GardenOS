from sqlalchemy import String, Integer, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base


class Plaga(Base):
    __tablename__ = "plagas"

    id_plaga: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    id_lote: Mapped[int] = mapped_column(Integer, ForeignKey("lote.id_lote", ondelete="CASCADE"), nullable=False)
    nombre_plaga: Mapped[str | None] = mapped_column(String(30), nullable=True)
    tratamiento: Mapped[str | None] = mapped_column(String(200), nullable=True)
    afectaciones: Mapped[str | None] = mapped_column(String(255), nullable=True)
    causas: Mapped[str | None] = mapped_column(String(255), nullable=True)
    peligro: Mapped[str] = mapped_column(String(20), nullable=False)
    imagen_plaga: Mapped[str | None] = mapped_column(String(255), nullable=True)
