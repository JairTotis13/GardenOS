from sqlalchemy import String, Integer, Float, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class Lote(Base):
    __tablename__ = "lote"

    id_lote: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    id_planta: Mapped[int] = mapped_column(Integer, ForeignKey("plantas.id_planta", ondelete="CASCADE"), nullable=False)
    id_usuario: Mapped[int] = mapped_column(Integer, ForeignKey("usuarios.id_usuario", ondelete="CASCADE"), nullable=False)
    id_sensor: Mapped[int | None] = mapped_column(Integer, ForeignKey("sensores.id_sensor", ondelete="SET NULL"), nullable=True)
    nombre_lote: Mapped[str] = mapped_column(String(255), nullable=False)
    fecha_inicial: Mapped[str] = mapped_column(String(20), nullable=False)
    cantidad_inicial: Mapped[int] = mapped_column(Integer, nullable=False)
    cantidad_actual: Mapped[int] = mapped_column(Integer, nullable=False)
    estado: Mapped[str] = mapped_column(String(50), nullable=False)  # germinacion, siembra, crecimiento, cosecha, finalizado
    humedad_optima: Mapped[int] = mapped_column(Integer, nullable=False, default=60)
    temperatura_optima: Mapped[int] = mapped_column(Integer, nullable=False, default=22)
    riego: Mapped[int | None] = mapped_column(Integer, nullable=True, default=30)
    intervalo: Mapped[int | None] = mapped_column(Integer, nullable=True, default=60)

    planta = relationship("Planta", back_populates="lotes")
    historial = relationship("Historial", back_populates="lote", cascade="all, delete-orphan")
    humedades = relationship("Humedad", back_populates="lote", cascade="all, delete-orphan")
    temperaturas = relationship("Temperatura", back_populates="lote", cascade="all, delete-orphan")
    riegos = relationship("Riego", back_populates="lote", cascade="all, delete-orphan")
