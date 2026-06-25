from datetime import date, datetime
from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional


class UsuarioCreate(BaseModel):
    nombre: str
    correo: EmailStr
    passwd: str
    confirm_passwd: str
    imagen: Optional[str] = None

    @field_validator("nombre")
    @classmethod
    def nombre_not_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("El nombre no puede estar vacío")
        return v.strip()

    @field_validator("confirm_passwd")
    @classmethod
    def passwords_match(cls, v: str, info) -> str:
        if "passwd" in info.data and v != info.data["passwd"]:
            raise ValueError("Las contraseñas no coinciden")
        return v


class UsuarioLogin(BaseModel):
    identificador: str
    passwd: str


class UsuarioResponse(BaseModel):
    id_usuario: int
    nombre: str
    correo: str
    dias: date
    imagen: Optional[str] = None

    model_config = {"from_attributes": True}


class UsuarioUpdate(BaseModel):
    nombre: Optional[str] = None
    imagen: Optional[str] = None


class PasswordChange(BaseModel):
    current_passwd: str
    new_passwd: str
    confirm_passwd: str

    @field_validator("confirm_passwd")
    @classmethod
    def passwords_match(cls, v: str, info) -> str:
        if "new_passwd" in info.data and v != info.data["new_passwd"]:
            raise ValueError("Las nuevas contraseñas no coinciden")
        return v


class EmailChange(BaseModel):
    new_email: EmailStr


class DeleteAccount(BaseModel):
    nombre: str
    passwd: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    usuario: UsuarioResponse
