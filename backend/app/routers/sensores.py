from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.usuario import Usuario
from app.models.sensor import Sensor
from app.models.lote import Lote
from app.models.humedad import Humedad
from app.models.temperatura import Temperatura
from app.schemas.sensor import SensorCreate, SensorUpdate, SensorResponse, SensorReading

router = APIRouter(prefix="/api/sensores", tags=["sensores"])


@router.get("", response_model=list[SensorResponse])
async def list_sensores(
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Sensor).where(Sensor.id_usuario == current_user.id_usuario)
    )
    return result.scalars().all()


@router.get("/{id_sensor}", response_model=dict)
async def get_sensor(
    id_sensor: int,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Sensor).where(Sensor.id_sensor == id_sensor, Sensor.id_usuario == current_user.id_usuario)
    )
    sensor = result.scalar_one_or_none()
    if not sensor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Sensor no encontrado")

    lote_nombre = None
    if sensor.id_lote:
        lote_result = await db.execute(select(Lote.nombre_lote).where(Lote.id_lote == sensor.id_lote))
        lote_nombre = lote_result.scalar_one_or_none()

    return {
        "id_sensor": sensor.id_sensor,
        "id_lote": sensor.id_lote,
        "id_usuario": sensor.id_usuario,
        "nombre": sensor.nombre,
        "tipo": sensor.tipo,
        "valor": sensor.valor,
        "url_conexion": sensor.url_conexion,
        "lote_nombre": lote_nombre,
    }


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_sensor(
    data: SensorCreate,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    sensor = Sensor(
        id_usuario=current_user.id_usuario,
        nombre=data.nombre,
        tipo=data.tipo,
        id_lote=data.id_lote,
        url_conexion=data.url_conexion,
    )
    db.add(sensor)
    await db.commit()
    await db.refresh(sensor)

    if data.id_lote:
        lote_result = await db.execute(select(Lote).where(Lote.id_lote == data.id_lote))
        lote = lote_result.scalar_one_or_none()
        if lote:
            lote.id_sensor = sensor.id_sensor
            await db.commit()

    return {"message": "Sensor creado correctamente", "id_sensor": sensor.id_sensor}


@router.put("/{id_sensor}")
async def update_sensor(
    id_sensor: int,
    data: SensorUpdate,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Sensor).where(Sensor.id_sensor == id_sensor, Sensor.id_usuario == current_user.id_usuario)
    )
    sensor = result.scalar_one_or_none()
    if not sensor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Sensor no encontrado")

    old_lote_id = sensor.id_lote

    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(sensor, field, value)
    await db.commit()

    if old_lote_id and old_lote_id != sensor.id_lote:
        old_lote = (await db.execute(select(Lote).where(Lote.id_lote == old_lote_id))).scalar_one_or_none()
        if old_lote:
            old_lote.id_sensor = None
            await db.commit()

    if sensor.id_lote:
        new_lote = (await db.execute(select(Lote).where(Lote.id_lote == sensor.id_lote))).scalar_one_or_none()
        if new_lote:
            new_lote.id_sensor = sensor.id_sensor
            await db.commit()

    return {"message": "Sensor actualizado correctamente"}


@router.post("/{id_sensor}/desvincular")
async def desvincular_sensor(
    id_sensor: int,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Sensor).where(Sensor.id_sensor == id_sensor, Sensor.id_usuario == current_user.id_usuario)
    )
    sensor = result.scalar_one_or_none()
    if not sensor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Sensor no encontrado")

    if sensor.id_lote:
        lote_result = await db.execute(select(Lote).where(Lote.id_lote == sensor.id_lote))
        lote = lote_result.scalar_one_or_none()
        if lote:
            lote.id_sensor = None
        sensor.id_lote = None
        await db.commit()

    return {"message": "Sensor desvinculado correctamente"}


@router.delete("/{id_sensor}")
async def delete_sensor(
    id_sensor: int,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Sensor).where(Sensor.id_sensor == id_sensor, Sensor.id_usuario == current_user.id_usuario)
    )
    sensor = result.scalar_one_or_none()
    if not sensor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Sensor no encontrado")

    if sensor.id_lote:
        lote_result = await db.execute(select(Lote).where(Lote.id_lote == sensor.id_lote))
        lote = lote_result.scalar_one_or_none()
        if lote:
            lote.id_sensor = None

    await db.delete(sensor)
    await db.commit()
    return {"message": "Sensor eliminado correctamente"}


@router.post("/reading")
async def register_reading(reading: SensorReading, db: AsyncSession = Depends(get_db)):
    sensor_result = await db.execute(select(Sensor).where(Sensor.id_sensor == reading.sensor_id))
    sensor = sensor_result.scalar_one_or_none()
    if not sensor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Sensor no encontrado")

    if sensor.id_lote:
        now = datetime.now()
        fecha = now.strftime("%Y-%m-%d")
        hora = now.strftime("%H:%M")

        humedad = Humedad(id_lote=sensor.id_lote, fecha=fecha, hora=hora, humedad=reading.humedad)
        temperatura = Temperatura(id_lote=sensor.id_lote, fecha=fecha, hora=hora, temperatura=reading.temperatura)
        sensor.valor = reading.humedad
        db.add_all([humedad, temperatura])
        await db.commit()

    return {"message": "Lectura registrada correctamente"}
