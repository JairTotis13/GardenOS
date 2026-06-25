from sqlalchemy import String, Integer, Float, Date, Time, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class Riego(Base):
    __tablename__ = "riego"

    id_riego: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    id_lote: Mapped[int] = mapped_column(Integer, ForeignKey("lote.id_lote", ondelete="CASCADE"), nullable=False)
    fecha: Mapped[str | None] = mapped_column(String(12), nullable=True)
    hora: Mapped[str | None] = mapped_column(String(12), nullable=True)
    duracion: Mapped[str | None] = mapped_column(String(12), nullable=True)
    cantidad_agua: Mapped[float | None] = mapped_column(Float, nullable=True)
    unidad: Mapped[str | None] = mapped_column(String(30), nullable=True)
    ph_agua: Mapped[float | None] = mapped_column(Float, nullable=True)

    lote = relationship("Lote", back_populates="riegos")
