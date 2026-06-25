from sqlalchemy import String, Integer, Date, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class Historial(Base):
    __tablename__ = "historial"

    id_historial: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    id_lote: Mapped[int] = mapped_column(Integer, ForeignKey("lote.id_lote", ondelete="CASCADE"), nullable=False)
    estado: Mapped[str | None] = mapped_column(String(50), nullable=True)
    fecha: Mapped[str | None] = mapped_column(String(12), nullable=True)
    cantidad: Mapped[int] = mapped_column(Integer, nullable=False)

    lote = relationship("Lote", back_populates="historial")
