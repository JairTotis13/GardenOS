from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.database import get_db
from app.dependencies import get_current_user
from app.models.usuario import Usuario
from app.models.lote import Lote
from app.models.planta import Planta
from app.models.historial import Historial
from app.schemas.lote import LoteCreate, LoteUpdate, LoteResponse, LoteUpdateOptimos

router = APIRouter(prefix="/api/lotes", tags=["lotes"])


@router.get("", response_model=list[dict])
async def list_lotes(
    estado: Optional[str] = Query(None, description="Filtrar por estado. Usar 'finalizado' para terminados"),
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    query = (
        select(Lote, Planta.nombre, Planta.tipo, Planta.imagen)
        .join(Planta, Lote.id_planta == Planta.id_planta)
        .where(Planta.id_usuario == current_user.id_usuario)
    )
    if estado:
        query = query.where(Lote.estado == estado)
    else:
        query = query.where(Lote.estado != "finalizado")

    result = await db.execute(query)
    rows = result.all()

    return [
        {
            "id_lote": lote.id_lote,
            "id_planta": lote.id_planta,
            "nombre_lote": lote.nombre_lote,
            "fecha_inicial": lote.fecha_inicial,
            "cantidad_inicial": lote.cantidad_inicial,
            "cantidad_actual": lote.cantidad_actual,
            "estado": lote.estado,
            "humedad_optima": lote.humedad_optima,
            "temperatura_optima": lote.temperatura_optima,
            "planta_nombre": nombre,
            "planta_tipo": tipo,
            "planta_imagen": imagen,
        }
        for lote, nombre, tipo, imagen in rows
    ]


@router.get("/{id_lote}", response_model=dict)
async def get_lote(
    id_lote: int,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Lote, Planta.nombre, Planta.tipo, Planta.imagen)
        .join(Planta, Lote.id_planta == Planta.id_planta)
        .where(Lote.id_lote == id_lote, Planta.id_usuario == current_user.id_usuario)
    )
    row = result.one_or_none()
    if not row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lote no encontrado")

    lote, nombre, tipo, imagen = row
    return {
        **{c.name: getattr(lote, c.name) for c in lote.__table__.columns},
        "planta_nombre": nombre,
        "planta_tipo": tipo,
        "planta_imagen": imagen,
    }


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_lote(
    data: LoteCreate,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Planta).where(Planta.id_planta == data.id_planta, Planta.id_usuario == current_user.id_usuario)
    )
    planta = result.scalar_one_or_none()
    if not planta:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Planta no encontrada")

    lote = Lote(
        id_planta=data.id_planta,
        id_usuario=current_user.id_usuario,
        nombre_lote=data.nombre_lote,
        fecha_inicial=data.fecha_inicial,
        cantidad_inicial=data.cantidad,
        cantidad_actual=data.cantidad,
        estado=data.estado,
        humedad_optima=data.humedad_optima,
        temperatura_optima=data.temperatura_optima,
        riego=data.riego,
        intervalo=data.intervalo,
    )
    db.add(lote)
    await db.commit()
    await db.refresh(lote)

    historial = Historial(id_lote=lote.id_lote, estado=data.estado, fecha=data.fecha_inicial, cantidad=data.cantidad)
    db.add(historial)
    await db.commit()

    return {"message": "Lote creado correctamente", "id_lote": lote.id_lote}


@router.put("/{id_lote}")
async def update_lote(
    id_lote: int,
    data: LoteUpdate,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Lote).where(Lote.id_lote == id_lote, Lote.id_usuario == current_user.id_usuario)
    )
    lote = result.scalar_one_or_none()
    if not lote:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lote no encontrado")

    if data.nombre_lote is not None:
        lote.nombre_lote = data.nombre_lote
    if data.cantidad_actual is not None:
        lote.cantidad_actual = data.cantidad_actual
    await db.commit()
    return {"message": "Lote actualizado correctamente"}


@router.put("/{id_lote}/optimos")
async def update_optimos(
    id_lote: int,
    data: LoteUpdateOptimos,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Lote).where(Lote.id_lote == id_lote, Lote.id_usuario == current_user.id_usuario)
    )
    lote = result.scalar_one_or_none()
    if not lote:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lote no encontrado")

    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(lote, field, value)
    await db.commit()
    return {"message": "Valores óptimos actualizados"}


@router.delete("/{id_lote}")
async def delete_lote(
    id_lote: int,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Lote).where(Lote.id_lote == id_lote, Lote.id_usuario == current_user.id_usuario)
    )
    lote = result.scalar_one_or_none()
    if not lote:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lote no encontrado")

    await db.delete(lote)
    await db.commit()
    return {"message": "Lote eliminado correctamente"}
