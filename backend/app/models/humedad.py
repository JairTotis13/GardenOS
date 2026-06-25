from sqlalchemy import String, Integer, Float, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class Humedad(Base):
    __tablename__ = "humedad"

    id_humedad: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    id_lote: Mapped[int] = mapped_column(Integer, ForeignKey("lote.id_lote", ondelete="CASCADE"), nullable=False)
    fecha: Mapped[str | None] = mapped_column(String(12), nullable=True)
    hora: Mapped[str | None] = mapped_column(String(12), nullable=True)
    humedad: Mapped[float | None] = mapped_column(Float, nullable=True)

    lote = relationship("Lote", back_populates="humedades")
