from typing import Optional
from pydantic import BaseModel


class PlantaCreate(BaseModel):
    nombre: str
    tipo: str
    descripcion: str
    imagen: Optional[str] = None


class PlantaUpdate(BaseModel):
    nombre: Optional[str] = None
    tipo: Optional[str] = None
    descripcion: Optional[str] = None
    imagen: Optional[str] = None


class PlantaResponse(BaseModel):
    id_planta: int
    id_usuario: int
    nombre: str
    tipo: str
    descripcion: str
    imagen: Optional[str] = None

    model_config = {"from_attributes": True}
