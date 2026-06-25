from sqlalchemy import String, Integer, Float, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base


class CambioTierra(Base):
    __tablename__ = "cambio_tierra"

    id_tierra: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    id_lote: Mapped[int] = mapped_column(Integer, ForeignKey("lote.id_lote", ondelete="CASCADE"), nullable=False)
    fecha: Mapped[str | None] = mapped_column(String(12), nullable=True)
    textura: Mapped[str | None] = mapped_column(String(30), nullable=True)  # arenosa, arcillosa, limosa
    cantidad_tierra: Mapped[float | None] = mapped_column(Float, nullable=True)
