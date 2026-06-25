from typing import Optional
from pydantic import BaseModel


class SensorCreate(BaseModel):
    nombre: str
    tipo: str
    id_lote: Optional[int] = None
    url_conexion: Optional[str] = None


class SensorUpdate(BaseModel):
    nombre: Optional[str] = None
    tipo: Optional[str] = None
    id_lote: Optional[int] = None
    url_conexion: Optional[str] = None


class SensorResponse(BaseModel):
    id_sensor: int
    id_lote: Optional[int] = None
    id_usuario: int
    nombre: str
    tipo: Optional[str] = None
    valor: Optional[float] = None
    url_conexion: Optional[str] = None

    model_config = {"from_attributes": True}


class SensorReading(BaseModel):
    sensor_id: int
    humedad: float
    temperatura: float
    timestamp: str
