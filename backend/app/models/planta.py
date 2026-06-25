from sqlalchemy import String, Integer, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class Planta(Base):
    __tablename__ = "plantas"

    id_planta: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    id_usuario: Mapped[int] = mapped_column(Integer, ForeignKey("usuarios.id_usuario", ondelete="CASCADE"), nullable=False)
    nombre: Mapped[str] = mapped_column(String(255), nullable=False)
    tipo: Mapped[str] = mapped_column(String(50), nullable=False)  # hortaliza, ornato, matorral
    descripcion: Mapped[str] = mapped_column(String(510), nullable=False)
    imagen: Mapped[str | None] = mapped_column(String(255), nullable=True)

    usuario = relationship("Usuario", back_populates="plantas")
    lotes = relationship("Lote", back_populates="planta", cascade="all, delete-orphan")
