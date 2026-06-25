from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.usuario import Usuario
from app.models.lote import Lote
from app.models.planta import Planta
from app.models.humedad import Humedad
from app.models.temperatura import Temperatura
from app.models.riego import Riego
from app.services.ia import get_ai_recommendation

router = APIRouter(prefix="/api/ia", tags=["ia"])


@router.get("/{id_lote}")
async def generate_recommendation(
    id_lote: int,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Lote, Planta.nombre, Planta.tipo, Planta.descripcion)
        .join(Planta, Lote.id_planta == Planta.id_planta)
        .where(Lote.id_lote == id_lote, Planta.id_usuario == current_user.id_usuario)
    )
    row = result.one_or_none()
    if not row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lote no encontrado")

    lote, planta_nombre, planta_tipo, planta_descripcion = row

    hum_result = await db.execute(
        select(func.avg(Humedad.humedad), func.min(Humedad.humedad), func.max(Humedad.humedad))
        .where(Humedad.id_lote == id_lote)
    )
    avg_hum, min_hum, max_hum = hum_result.one()

    temp_result = await db.execute(
        select(func.avg(Temperatura.temperatura), func.min(Temperatura.temperatura), func.max(Temperatura.temperatura))
        .where(Temperatura.id_lote == id_lote)
    )
    avg_temp, min_temp, max_temp = temp_result.one()

    riego_result = await db.execute(
        select(func.count(Riego.id_riego)).where(Riego.id_lote == id_lote)
    )
    total_riegos = riego_result.scalar()

    data = {
        "planta_nombre": planta_nombre,
        "planta_tipo": planta_tipo,
        "planta_descripcion": planta_descripcion,
        "lote_nombre": lote.nombre_lote,
        "estado": lote.estado,
        "cantidad_actual": lote.cantidad_actual,
        "cantidad_inicial": lote.cantidad_inicial,
        "humedad_optima": lote.humedad_optima,
        "temperatura_optima": lote.temperatura_optima,
        "avg_humedad": round(avg_hum, 2) if avg_hum else None,
        "min_humedad": round(min_hum, 2) if min_hum else None,
        "max_humedad": round(max_hum, 2) if max_hum else None,
        "avg_temperatura": round(avg_temp, 2) if avg_temp else None,
        "min_temperatura": round(min_temp, 2) if min_temp else None,
        "max_temperatura": round(max_temp, 2) if max_temp else None,
        "total_riegos": total_riegos,
    }

    try:
        recommendation = get_ai_recommendation(data)
        return {"data": data, "recommendation": recommendation}
    except Exception:
        return {"data": data, "recommendation": "Servicio de IA no disponible. Configure GEMINI_API_KEY."}
