from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.usuario import Usuario
from app.models.lote import Lote
from app.models.planta import Planta
from app.models.lotes_terminados import LoteTerminado
from app.models.humedad import Humedad
from app.models.temperatura import Temperatura

router = APIRouter(prefix="/api/lotes_terminados", tags=["lotes_terminados"])


@router.get("")
async def list_lotes_terminados(
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(LoteTerminado, Lote.nombre_lote, Planta.nombre, Planta.imagen)
        .join(Lote, LoteTerminado.id_lote == Lote.id_lote)
        .join(Planta, Lote.id_planta == Planta.id_planta)
        .where(Planta.id_usuario == current_user.id_usuario)
    )
    rows = result.all()

    return [
        {
            "id_lote_terminado": lt.id_lote_terminado,
            "id_lote": lt.id_lote,
            "fecha_final": lt.fecha_final,
            "cantidad_final": lt.cantidad_final,
            "dias": lt.dias,
            "eficacia": lt.eficacia,
            "nombre_lote": nombre_lote,
            "planta_nombre": planta_nombre,
            "planta_imagen": planta_imagen,
        }
        for lt, nombre_lote, planta_nombre, planta_imagen in rows
    ]


@router.get("/{id_lote}")
async def get_lote_terminado(
    id_lote: int,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(LoteTerminado, Lote.nombre_lote, Lote.cantidad_inicial, Lote.cantidad_actual,
               Planta.nombre, Planta.imagen)
        .join(Lote, LoteTerminado.id_lote == Lote.id_lote)
        .join(Planta, Lote.id_planta == Planta.id_planta)
        .where(LoteTerminado.id_lote == id_lote, Planta.id_usuario == current_user.id_usuario)
    )
    row = result.one_or_none()
    if not row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lote terminado no encontrado")

    lt, nombre_lote, cant_inicial, cant_actual, planta_nombre, planta_imagen = row

    hum_result = await db.execute(
        select(func.avg(Humedad.humedad)).where(Humedad.id_lote == id_lote)
    )
    avg_humedad = hum_result.scalar()

    temp_result = await db.execute(
        select(func.avg(Temperatura.temperatura)).where(Temperatura.id_lote == id_lote)
    )
    avg_temperatura = temp_result.scalar()

    return {
        "id_lote_terminado": lt.id_lote_terminado,
        "id_lote": lt.id_lote,
        "fecha_final": lt.fecha_final,
        "cantidad_final": lt.cantidad_final,
        "dias": lt.dias,
        "eficacia": lt.eficacia,
        "nombre_lote": nombre_lote,
        "cantidad_inicial": cant_inicial,
        "cantidad_actual": cant_actual,
        "planta_nombre": planta_nombre,
        "planta_imagen": planta_imagen,
        "avg_humedad": round(avg_humedad, 2) if avg_humedad else None,
        "avg_temperatura": round(avg_temperatura, 2) if avg_temperatura else None,
    }
