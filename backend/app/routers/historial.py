from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.usuario import Usuario
from app.models.lote import Lote
from app.models.planta import Planta
from app.models.historial import Historial
from app.models.humedad import Humedad
from app.models.temperatura import Temperatura
from app.models.riego import Riego

router = APIRouter(prefix="/api/historial", tags=["historial"])


@router.get("/{id_lote}")
async def get_timeline(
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

    registros_result = await db.execute(
        select(Historial).where(Historial.id_lote == id_lote).order_by(Historial.fecha.asc())
    )
    registros = registros_result.scalars().all()

    etapas = []
    for i, reg in enumerate(registros):
        fecha_inicio = reg.fecha
        fecha_fin = registros[i + 1].fecha if i + 1 < len(registros) else None

        avg_humedad = None
        avg_temperatura = None
        total_riegos = None

        if fecha_fin:
            hum_result = await db.execute(
                select(func.avg(Humedad.humedad)).where(
                    Humedad.id_lote == id_lote,
                    Humedad.fecha >= fecha_inicio,
                    Humedad.fecha < fecha_fin,
                )
            )
            avg_humedad = hum_result.scalar()

            temp_result = await db.execute(
                select(func.avg(Temperatura.temperatura)).where(
                    Temperatura.id_lote == id_lote,
                    Temperatura.fecha >= fecha_inicio,
                    Temperatura.fecha < fecha_fin,
                )
            )
            avg_temperatura = temp_result.scalar()

            riego_result = await db.execute(
                select(func.count(Riego.id_riego)).where(
                    Riego.id_lote == id_lote,
                    Riego.fecha >= fecha_inicio,
                    Riego.fecha < fecha_fin,
                )
            )
            total_riegos = riego_result.scalar()

        anteriores = [r for r in registros if r.fecha < reg.fecha]
        perdida = anteriores[-1].cantidad - reg.cantidad if anteriores else 0

        cantidad_previa = registros[i - 1].cantidad if i > 0 else reg.cantidad
        dias = None
        if i > 0:
            d1 = __import__("datetime").datetime.strptime(registros[i - 1].fecha, "%Y-%m-%d")
            d2 = __import__("datetime").datetime.strptime(reg.fecha, "%Y-%m-%d")
            dias = (d2 - d1).days

        etapas.append({
            "estado": reg.estado,
            "fecha": reg.fecha,
            "cantidad": reg.cantidad,
            "dias": dias,
            "perdida": perdida,
            "cantidad_previa": cantidad_previa,
            "avg_humedad": round(avg_humedad, 2) if avg_humedad else None,
            "avg_temperatura": round(avg_temperatura, 2) if avg_temperatura else None,
            "total_riegos": total_riegos,
        })

    return {"etapas": etapas, "lote": {"nombre_lote": lote.nombre_lote, "estado": lote.estado}}
