from datetime import datetime, timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.usuario import Usuario
from app.models.lote import Lote
from app.models.planta import Planta
from app.models.sensor import Sensor
from app.models.humedad import Humedad
from app.models.temperatura import Temperatura
from app.models.historial import Historial

router = APIRouter(prefix="/api/stats", tags=["stats"])


@router.get("/home")
async def home_stats(
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Lote).where(Lote.id_usuario == current_user.id_usuario, Lote.estado != "finalizado")
    )
    lotes = result.scalars().all()

    result = await db.execute(
        select(Sensor).where(Sensor.id_usuario == current_user.id_usuario)
    )
    sensores = result.scalars().all()

    lote_data = None
    sensor_data = None

    import random

    if lotes:
        lote = random.choice(lotes)
        planta_result = await db.execute(select(Planta).where(Planta.id_planta == lote.id_planta))
        planta = planta_result.scalar_one_or_none()
        lote_data = {
            "id_lote": lote.id_lote,
            "nombre_lote": lote.nombre_lote,
            "cantidad_actual": lote.cantidad_actual,
            "estado": lote.estado,
            "fecha_inicial": lote.fecha_inicial,
            "planta_nombre": planta.nombre if planta else None,
            "planta_imagen": planta.imagen if planta else None,
        }

    if sensores:
        sensor = random.choice(sensores)
        lote_nombre = None
        if sensor.id_lote:
            lote_result = await db.execute(select(Lote.nombre_lote).where(Lote.id_lote == sensor.id_lote))
            lote_nombre = lote_result.scalar_one_or_none()

        sensor_data = {
            "id_sensor": sensor.id_sensor,
            "nombre": sensor.nombre,
            "tipo": sensor.tipo,
            "lote_nombre": lote_nombre,
            "url_conexion": sensor.url_conexion,
            "valor": sensor.valor,
        }

    return {"lote": lote_data, "sensor": sensor_data}


@router.get("/dashboard/{id_lote}")
async def dashboard_stats(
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

    lote, planta_nombre, planta_tipo, planta_imagen = row

    humedad_result = await db.execute(
        select(Humedad).where(Humedad.id_lote == id_lote).order_by(Humedad.id_humedad.desc()).limit(5)
    )
    humedades = humedad_result.scalars().all()

    temp_result = await db.execute(
        select(Temperatura).where(Temperatura.id_lote == id_lote).order_by(Temperatura.id_temperatura.desc()).limit(5)
    )
    temperaturas = temp_result.scalars().all()

    sensor_data = None
    if lote.id_sensor:
        sensor_result = await db.execute(select(Sensor).where(Sensor.id_sensor == lote.id_sensor))
        sensor = sensor_result.scalar_one_or_none()
        if sensor:
            sensor_data = {
                "id_sensor": sensor.id_sensor,
                "nombre": sensor.nombre,
                "tipo": sensor.tipo,
                "url_conexion": sensor.url_conexion,
            }

    fecha_inicial = datetime.strptime(lote.fecha_inicial, "%Y-%m-%d")
    dias_activos = (datetime.now() - fecha_inicial).days

    return {
        "lote": {
            "id_lote": lote.id_lote,
            "nombre_lote": lote.nombre_lote,
            "estado": lote.estado,
            "cantidad_actual": lote.cantidad_actual,
            "cantidad_inicial": lote.cantidad_inicial,
            "humedad_optima": lote.humedad_optima,
            "temperatura_optima": lote.temperatura_optima,
            "riego": lote.riego,
            "intervalo": lote.intervalo,
            "dias_activos": dias_activos,
        },
        "planta": {
            "nombre": planta_nombre,
            "tipo": planta_tipo,
            "imagen": planta_imagen,
        },
        "sensor": sensor_data,
        "humedades": [{"fecha": h.fecha, "hora": h.hora, "valor": h.humedad} for h in humedades],
        "temperaturas": [{"fecha": t.fecha, "hora": t.hora, "valor": t.temperatura} for t in temperaturas],
    }


@router.get("/historial/{id_lote}")
async def get_historial(
    id_lote: int,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Historial).where(Historial.id_lote == id_lote).order_by(Historial.id_historial.asc())
    )
    registros = result.scalars().all()

    etapas = {}
    for r in registros:
        if r.estado not in etapas:
            etapas[r.estado] = []
        etapas[r.estado].append({
            "estado": r.estado,
            "fecha": r.fecha,
            "cantidad": r.cantidad,
        })

    return {"historial": etapas, "registros": [{"estado": r.estado, "fecha": r.fecha, "cantidad": r.cantidad} for r in registros]}
