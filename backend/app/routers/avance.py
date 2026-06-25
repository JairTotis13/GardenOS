from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.usuario import Usuario
from app.models.lote import Lote
from app.models.planta import Planta
from app.models.historial import Historial
from app.models.lotes_terminados import LoteTerminado
from app.schemas.lote import LoteAvance

router = APIRouter(prefix="/api/avance", tags=["avance"])

ESTADOS_ORDEN = ["germinacion", "siembra", "crecimiento", "cosecha", "finalizado"]


@router.get("/{id_lote}")
async def get_avance_status(
    id_lote: int,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Lote).join(Planta).where(
            Lote.id_lote == id_lote, Planta.id_usuario == current_user.id_usuario
        )
    )
    lote = result.scalar_one_or_none()
    if not lote:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lote no encontrado")

    try:
        idx = ESTADOS_ORDEN.index(lote.estado)
    except ValueError:
        idx = 0

    posibles_estados = ESTADOS_ORDEN[idx + 1:] if idx + 1 < len(ESTADOS_ORDEN) else []

    return {
        "estado_actual": lote.estado,
        "posibles_estados": posibles_estados,
        "cantidad_actual": lote.cantidad_actual,
        "fecha_inicial": lote.fecha_inicial,
    }


@router.post("/{id_lote}")
async def avanzar_lote(
    id_lote: int,
    data: LoteAvance,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Lote).join(Planta).where(
            Lote.id_lote == id_lote, Planta.id_usuario == current_user.id_usuario
        )
    )
    lote = result.scalar_one_or_none()
    if not lote:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lote no encontrado")

    fecha_hoy = datetime.now().strftime("%Y-%m-%d")

    lote.estado = data.estado
    lote.cantidad_actual = data.cantidad_actual

    historial = Historial(
        id_lote=lote.id_lote,
        estado=data.estado,
        fecha=fecha_hoy,
        cantidad=data.cantidad_actual,
    )
    db.add(historial)

    if data.estado == "finalizado":
        fecha_inicial = datetime.strptime(lote.fecha_inicial, "%Y-%m-%d")
        dias = (datetime.now() - fecha_inicial).days
        eficacia = (data.cantidad_actual / lote.cantidad_inicial * 100) if lote.cantidad_inicial > 0 else 0

        lt = LoteTerminado(
            id_lote=lote.id_lote,
            fecha_final=fecha_hoy,
            cantidad_final=data.cantidad_actual,
            dias=dias,
            eficacia=eficacia,
        )
        db.add(lt)

    await db.commit()
    return {"message": "Lote avanzado correctamente", "nuevo_estado": data.estado}
