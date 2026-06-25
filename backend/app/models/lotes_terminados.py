from sqlalchemy import String, Integer, Float, Date, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base


class LoteTerminado(Base):
    __tablename__ = "lotes_terminados"

    id_lote_terminado: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    id_lote: Mapped[int] = mapped_column(Integer, ForeignKey("lote.id_lote", ondelete="CASCADE"), nullable=False)
    fecha_final: Mapped[str] = mapped_column(String(12), nullable=False)
    cantidad_final: Mapped[int] = mapped_column(Integer, nullable=False)
    dias: Mapped[int] = mapped_column(Integer, nullable=False)
    eficacia: Mapped[float] = mapped_column(Float, nullable=False)
