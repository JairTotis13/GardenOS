from datetime import date
from sqlalchemy import String, Date, Integer
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class Usuario(Base):
    __tablename__ = "usuarios"

    id_usuario: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    nombre: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    correo: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    passwd: Mapped[str] = mapped_column(String(128), nullable=False)
    dias: Mapped[date] = mapped_column(Date, nullable=False)
    imagen: Mapped[str | None] = mapped_column(String(255), nullable=True)

    plantas = relationship("Planta", back_populates="usuario", cascade="all, delete-orphan")
    sensores = relationship("Sensor", back_populates="usuario", cascade="all, delete-orphan")
