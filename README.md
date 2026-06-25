# GardenOS — Cultivo Inteligente

**FastAPI · React · PostgreSQL · MQTT · Gemini IA · Docker**

Plataforma IoT de gestión agrícola que monitorea cultivos en tiempo real mediante sensores DHT22/ESP32. Integra inteligencia artificial para predecir etapas óptimas de riego, detectar condiciones de plagas y generar recomendaciones personalizadas por lote. Dashboard interactivo con gráficas de humedad y temperatura, historial por etapas y cálculo de eficacia de cosecha.

## Arquitectura v2

```
Sensores IoT (ESP32/ESP8266)
       │
       ▼
  MQTT Broker (Mosquitto)
       │
       ▼
  FastAPI Backend (Python 3.14)
       │
       ├── PostgreSQL 16 (Datos)
       ├── Google Gemini 2.0 Flash (IA)
       └── WebSocket (Tiempo real)
              │
              ▼
       React Frontend (Vite + TailwindCSS)
```

## Stack Tecnológico

| Capa | Tecnología |
|---|---|
| **Backend** | Python 3.14 + FastAPI + SQLAlchemy 2.0 (async) |
| **Base de datos** | PostgreSQL 16 (driver: psycopg 3) |
| **Frontend** | React 18 + Vite + TailwindCSS 3 + TypeScript |
| **IoT** | MQTT (Mosquitto) + ESP32/ESP8266 |
| **IA** | Google Gemini 2.0 Flash (SDK: google-genai) |
| **Tiempo real** | FastAPI WebSockets |
| **Auth** | JWT (python-jose 3.5) + bcrypt |
| **Empaquetado** | Docker + docker-compose |
| **Package manager** | pnpm (frontend) |

## Características

- Registro y autenticación de usuarios (JWT + bcrypt)
- Gestión de plantas (CRUD) con imágenes
- Administración de lotes de cultivo con seguimiento por etapas (germinación → siembra → crecimiento → cosecha → finalizado)
- Dashboard con estadísticas y gráficas (Chart.js)
- Sensores IoT (DHT22/DHT11) con monitoreo MQTT en tiempo real
- Historial de cambios por lote con línea de tiempo
- Módulo de IA (Google Gemini) con recomendaciones personalizadas y fallback local
- **Perfil con diseño 3D**: efecto tilt, sistema solar orbital, partículas flotantes
- **Lienzo Zen interactivo**: dibuja flores con partículas, abejas, paleta de colores, modo automático
- Registro de lotes terminados con cálculo de eficacia

## Estructura del proyecto

```
GardenOS/
├── docker-compose.yml
├── README.md
├── .htaccess                    # (legacy PHP)
├── DB/                          # (legacy PHP - MySQL schemas)
├── dev/                         # (legacy PHP - app original)
│
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   ├── .env.example
│   ├── .gitignore
│   ├── db/
│   │   └── init.sql              # Esquema PostgreSQL
│   ├── mosquitto/
│   │   └── mosquitto.conf        # Config broker MQTT
│   └── app/
│       ├── main.py               # FastAPI entry point
│       ├── config.py             # Settings (pydantic-settings)
│       ├── database.py           # SQLAlchemy async + psycopg
│       ├── dependencies.py       # Auth dependency (JWT)
│       ├── models/               # 15 modelos SQLAlchemy
│       ├── schemas/              # Pydantic schemas
│       ├── routers/              # 10 routers REST
│       │   ├── auth.py           # Login, signup
│       │   ├── perfil.py         # Perfil CRUD
│       │   ├── plantas.py        # Plantas CRUD
│       │   ├── lotes.py          # Lotes CRUD
│       │   ├── sensores.py       # Sensores CRUD + IoT readings
│       │   ├── stats.py          # Dashboard, home stats
│       │   ├── historial.py      # Timeline con promedios
│       │   ├── lotes_terminados.py
│       │   ├── avance.py         # Avanzar etapa de cultivo
│       │   ├── ia.py             # Gemini IA
│       │   └── websocket.py      # Tiempo real
│       ├── services/
│       │   ├── ia.py             # Google Gemini 2.0 Flash
│       │   └── mqtt.py           # Cliente MQTT (paho)
│       └── utils/
│           └── security.py       # JWT + bcrypt
│
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── vite.config.ts
    ├── tailwind.config.js
    ├── tsconfig.json
    ├── index.html
    ├── .gitignore
    └── src/
        ├── main.tsx
        ├── App.tsx               # React Router con 22 rutas
        ├── index.css             # Tailwind + componentes reusables
        ├── api/
        │   └── client.ts         # Axios + JWT interceptor
        ├── contexts/
        │   └── AuthContext.tsx    # Estado de autenticación
        ├── components/
        │   ├── Sidebar.tsx       # Sidebar colapsable con iconos
        │   ├── Layout.tsx        # Layout con sidebar + outlet
        │   ├── ProtectedRoute.tsx
        │   └── TileGrid.tsx      # Grid responsivo de tarjetas
        └── pages/
            ├── bienvenida/       # Landing page
            ├── auth/             # Login, Signup
            ├── home/             # Panel principal
            ├── perfil/           # Perfil (3D tilt, sistema solar)
            ├── plantas/          # List, View, Add
            ├── lotes/            # List, View, Add
            ├── sensores/         # List, View, Add
            ├── stats/            # Dashboard + Config óptimos
            ├── historial/        # Timeline del lote
            ├── avance/           # Avanzar etapa
            ├── lotes_terminados/ # Terminados + gráficas finales
            ├── ia/               # GardenIA
            └── zen/              # Zen + DrawFlowers (canvas, abejas)
```

## Instalación

### Requisitos

- Python 3.12+ (probado en 3.14)
- Node.js 22+ con pnpm
- PostgreSQL 16 (opcional con Docker)

### Con Docker (recomendado)

```bash
cd GardenOS
cp backend/.env.example backend/.env
# Editar backend/.env con tus claves (GEMINI_API_KEY, etc.)
docker-compose up -d

# Acceder:
# Frontend → http://localhost:5173
# Backend  → http://localhost:8000/docs (Swagger)
# MQTT     → localhost:1883
```

### Sin Docker

```bash
# Backend
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000

# Frontend
cd frontend
pnpm install
pnpm dev
```

### Base de datos

```bash
# Con Docker se crea automáticamente con init.sql
# Sin Docker:
psql -U postgres -c "CREATE DATABASE gardenos"
psql -U postgres -d gardenos -f backend/db/init.sql
```

### Configurar IA (Google Gemini)

1. Obtén una API key gratuita en https://aistudio.google.com/apikey
2. Agrégala a `backend/.env`:
   ```
   GEMINI_API_KEY=tu-api-key-aqui
   ```
3. Sin API key, el sistema usa un fallback local con análisis de reglas

## API Endpoints

### Auth
| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| POST | `/api/auth/signup` | — | Registro de usuario |
| POST | `/api/auth/login` | — | Inicio de sesión |

### Perfil
| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/perfil` | ✓ | Obtener perfil |
| PUT | `/api/perfil` | ✓ | Editar nombre/imagen |
| PUT | `/api/perfil/password` | ✓ | Cambiar contraseña |
| PUT | `/api/perfil/email` | ✓ | Cambiar correo |
| DELETE | `/api/perfil` | ✓ | Eliminar cuenta |

### Plantas
| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/plantas` | ✓ | Listar plantas del usuario |
| POST | `/api/plantas` | ✓ | Crear planta |
| GET | `/api/plantas/{id}` | ✓ | Ver planta |
| PUT | `/api/plantas/{id}` | ✓ | Editar planta |
| DELETE | `/api/plantas/{id}` | ✓ | Eliminar planta |

### Lotes
| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/lotes` | ✓ | Listar lotes activos |
| POST | `/api/lotes` | ✓ | Crear lote |
| GET | `/api/lotes/{id}` | ✓ | Ver lote |
| PUT | `/api/lotes/{id}` | ✓ | Editar lote |
| DELETE | `/api/lotes/{id}` | ✓ | Eliminar lote |
| PUT | `/api/lotes/{id}/optimos` | ✓ | Configurar valores óptimos |

### Sensores
| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/sensores` | ✓ | Listar sensores |
| POST | `/api/sensores` | ✓ | Crear sensor |
| GET | `/api/sensores/{id}` | ✓ | Ver sensor |
| PUT | `/api/sensores/{id}` | ✓ | Editar sensor |
| DELETE | `/api/sensores/{id}` | ✓ | Eliminar sensor |
| POST | `/api/sensores/{id}/desvincular` | ✓ | Desvincular de lote |
| POST | `/api/sensores/reading` | — | Registrar lectura IoT (ESP32) |

### Dashboard & Stats
| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/stats/home` | ✓ | Resumen del panel principal |
| GET | `/api/stats/dashboard/{id}` | ✓ | Dashboard por lote |
| GET | `/api/stats/historial/{id}` | ✓ | Historial de etapas |

### Historial
| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/historial/{id}` | ✓ | Timeline con promedios y riegos |

### Avance
| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/avance/{id}` | ✓ | Estado actual y posibles etapas |
| POST | `/api/avance/{id}` | ✓ | Avanzar a siguiente etapa |

### Lotes terminados
| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/lotes_terminados` | ✓ | Listar lotes finalizados |
| GET | `/api/lotes_terminados/{id}` | ✓ | Ver lote terminado + eficacia |

### IA
| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/ia/{id}` | ✓ | Recomendación Gemini + datos del lote |

### Tiempo real
| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| WS | `/ws/{lote_id}` | — | WebSocket para datos en vivo |

### Sistema
| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/api/health` | — | Health check del servidor |

