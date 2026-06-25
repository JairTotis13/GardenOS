from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql://gardenos:gardenos@localhost:5432/gardenos"
    SECRET_KEY: str = "dev-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24 horas
    MQTT_BROKER: str = "localhost"
    MQTT_PORT: int = 1883
    MQTT_USER: str = "gardenos"
    MQTT_PASS: str = "gardenos"
    GEMINI_API_KEY: str = ""
    FIREBASE_SENSOR_URL: str = "https://gardenos-5a87b-default-rtdb.firebaseio.com/gardenos"
    CORS_ORIGINS: str = "http://localhost:5173"

    class Config:
        env_file = ".env"


settings = Settings()
