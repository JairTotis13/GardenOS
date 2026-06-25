from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker
from sqlalchemy.orm import DeclarativeBase
from app.config import settings

raw_url = settings.DATABASE_URL
raw_url = raw_url.replace("postgresql+asyncpg://", "postgresql+psycopg_async://")
raw_url = raw_url.replace("postgresql://", "postgresql+psycopg_async://")

engine = create_async_engine(raw_url, echo=False)
async_session = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


async def get_db():
    async with async_session() as session:
        try:
            yield session
        finally:
            await session.close()
