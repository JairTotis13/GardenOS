from sqlalchemy import String, Integer, Float, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class Sensor(Base):
    __tablename__ = "sensores"

    id_sensor: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    id_lote: Mapped[int | None] = mapped_column(Integer, ForeignKey("lote.id_lote", ondelete="SET NULL"), nullable=True)
    id_usuario: Mapped[int] = mapped_column(Integer, ForeignKey("usuarios.id_usuario", ondelete="CASCADE"), nullable=False)
    nombre: Mapped[str] = mapped_column(String(128), nullable=False)
    tipo: Mapped[str | None] = mapped_column(String(50), nullable=True)  # dht22, dht11
    valor: Mapped[float | None] = mapped_column(Float, nullable=True)
    url_conexion: Mapped[str | None] = mapped_column(String(255), nullable=True)

    usuario = relationship("Usuario", back_populates="sensores")
