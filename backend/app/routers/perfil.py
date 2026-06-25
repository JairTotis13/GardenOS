from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.usuario import Usuario
from app.schemas.usuario import (
    UsuarioResponse,
    UsuarioUpdate,
    PasswordChange,
    EmailChange,
    DeleteAccount,
)
from app.utils.security import hash_password, verify_password

router = APIRouter(prefix="/api/perfil", tags=["perfil"])


@router.get("", response_model=UsuarioResponse)
async def get_profile(current_user: Usuario = Depends(get_current_user)):
    return UsuarioResponse.model_validate(current_user)


@router.put("", response_model=UsuarioResponse)
async def update_profile(
    data: UsuarioUpdate,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if data.nombre is not None:
        current_user.nombre = data.nombre
    if data.imagen is not None:
        current_user.imagen = data.imagen
    await db.commit()
    await db.refresh(current_user)
    return UsuarioResponse.model_validate(current_user)


@router.put("/password", status_code=status.HTTP_200_OK)
async def change_password(
    data: PasswordChange,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if not verify_password(data.current_passwd, current_user.passwd):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Contraseña actual incorrecta")
    current_user.passwd = hash_password(data.new_passwd)
    await db.commit()
    return {"message": "Contraseña actualizada correctamente"}


@router.put("/email", status_code=status.HTTP_200_OK)
async def change_email(
    data: EmailChange,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    current_user.correo = str(data.new_email)
    await db.commit()
    return {"message": "Correo actualizado correctamente"}


@router.delete("", status_code=status.HTTP_200_OK)
async def delete_account(
    data: DeleteAccount,
    current_user: Usuario = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if current_user.nombre != data.nombre:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Nombre de usuario incorrecto")
    if not verify_password(data.passwd, current_user.passwd):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Contraseña incorrecta")
    await db.delete(current_user)
    await db.commit()
    return {"message": "Cuenta eliminada correctamente"}
