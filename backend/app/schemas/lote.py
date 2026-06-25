from typing import Optional
from datetime import date
from pydantic import BaseModel


class LoteCreate(BaseModel):
    id_planta: int
    nombre_lote: str
    fecha_inicial: str
    estado: str
    cantidad: int
    humedad_optima: int = 60
    temperatura_optima: int = 22
    riego: int = 30
    intervalo: int = 60


class LoteUpdate(BaseModel):
    nombre_lote: Optional[str] = None
    cantidad_actual: Optional[int] = None


class LoteUpdateOptimos(BaseModel):
    temperatura_optima: Optional[int] = None
    humedad_optima: Optional[int] = None
    riego: Optional[int] = None
    intervalo: Optional[int] = None


class LoteResponse(BaseModel):
    id_lote: int
    id_planta: int
    id_usuario: int
    id_sensor: Optional[int] = None
    nombre_lote: str
    fecha_inicial: str
    cantidad_inicial: int
    cantidad_actual: int
    estado: str
    humedad_optima: int
    temperatura_optima: int
    riego: Optional[int] = None
    intervalo: Optional[int] = None

    model_config = {"from_attributes": True}


class LoteAvance(BaseModel):
    estado: str
    cantidad_actual: int
