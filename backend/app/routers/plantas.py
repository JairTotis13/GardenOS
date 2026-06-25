from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.usuario import Usuario
from app.models.planta import Planta
from app.models.lote import Lote
from app.schemas.planta import PlantaCreate, PlantaUpdate, PlantaResponse

router = APIRouter(prefix="/api/plantas", tags=["plantas"])


@router.get("", response_model=list[PlantaResponse])
async def list_plantas(
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Planta).where(Planta.id_usuario == current_user.id_usuario)
    )
    return result.scalars().all()


@router.get("/{id_planta}", response_model=PlantaResponse)
async def get_planta(
    id_planta: int,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Planta).where(
            Planta.id_planta == id_planta,
            Planta.id_usuario == current_user.id_usuario,
        )
    )
    planta = result.scalar_one_or_none()
    if not planta:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Planta no encontrada")
    return planta


@router.post("", response_model=PlantaResponse, status_code=status.HTTP_201_CREATED)
async def create_planta(
    data: PlantaCreate,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    planta = Planta(
        id_usuario=current_user.id_usuario,
        nombre=data.nombre,
        tipo=data.tipo,
        descripcion=data.descripcion,
        imagen=data.imagen,
    )
    db.add(planta)
    await db.commit()
    await db.refresh(planta)
    return planta


@router.put("/{id_planta}", response_model=PlantaResponse)
async def update_planta(
    id_planta: int,
    data: PlantaUpdate,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Planta).where(
            Planta.id_planta == id_planta,
            Planta.id_usuario == current_user.id_usuario,
        )
    )
    planta = result.scalar_one_or_none()
    if not planta:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Planta no encontrada")

    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(planta, field, value)
    await db.commit()
    await db.refresh(planta)
    return planta


@router.delete("/{id_planta}", status_code=status.HTTP_200_OK)
async def delete_planta(
    id_planta: int,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Planta).where(
            Planta.id_planta == id_planta,
            Planta.id_usuario == current_user.id_usuario,
        )
    )
    planta = result.scalar_one_or_none()
    if not planta:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Planta no encontrada")

    lotes_result = await db.execute(select(Lote).where(Lote.id_planta == id_planta))
    if lotes_result.scalar_one_or_none():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="No se puede eliminar: tiene lotes asociados")

    await db.delete(planta)
    await db.commit()
    return {"message": "Planta eliminada correctamente"}
