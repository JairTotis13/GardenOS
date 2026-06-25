from datetime import date, timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select, or_
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.usuario import Usuario
from app.schemas.usuario import (
    UsuarioCreate,
    UsuarioLogin,
    UsuarioResponse,
    TokenResponse,
)
from app.utils.security import hash_password, verify_password, create_access_token

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/signup", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
async def signup(data: UsuarioCreate, db: AsyncSession = Depends(get_db)):
    existing = await db.execute(
        select(Usuario).where(
            or_(Usuario.nombre == data.nombre, Usuario.correo == data.correo)
        )
    )
    if existing.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="El nombre de usuario o correo ya está registrado",
        )

    usuario = Usuario(
        nombre=data.nombre,
        correo=data.correo,
        passwd=hash_password(data.passwd),
        dias=date.today(),
        imagen=data.imagen,
    )
    db.add(usuario)
    await db.commit()
    await db.refresh(usuario)

    token = create_access_token(data={"sub": str(usuario.id_usuario)})
    return TokenResponse(
        access_token=token,
        usuario=UsuarioResponse.model_validate(usuario),
    )


@router.post("/login", response_model=TokenResponse)
async def login(data: UsuarioLogin, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Usuario).where(
            or_(
                Usuario.nombre == data.identificador,
                Usuario.correo == data.identificador,
            )
        )
    )
    usuario = result.scalar_one_or_none()

    if not usuario or not verify_password(data.passwd, usuario.passwd):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciales inválidas",
        )

    token = create_access_token(data={"sub": str(usuario.id_usuario)})
    return TokenResponse(
        access_token=token,
        usuario=UsuarioResponse.model_validate(usuario),
    )
