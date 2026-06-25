from contextlib import asynccontextmanager
import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import engine, Base
from app.routers import auth, plantas, lotes, sensores, stats, perfil, historial, lotes_terminados, avance, ia
from app.services.mqtt import start_mqtt

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Iniciando GardenOS Backend...")
    start_mqtt()
    yield
    logger.info("Apagando GardenOS Backend...")


app = FastAPI(
    title="GardenOS — Cultivo Inteligente",
    description="Plataforma IoT de gestión agrícola con IA para monitoreo de cultivos en tiempo real",
    version="2.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS.split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(perfil.router)
app.include_router(plantas.router)
app.include_router(lotes.router)
app.include_router(sensores.router)
app.include_router(stats.router)
app.include_router(historial.router)
app.include_router(lotes_terminados.router)
app.include_router(avance.router)
app.include_router(ia.router)


@app.get("/api/health")
async def health_check():
    return {"status": "ok", "version": "2.0.0"}
