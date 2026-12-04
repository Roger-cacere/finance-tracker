# Finance Tracker

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

## Descripción

Finance Tracker es una aplicación web full stack de gestión de finanzas personales que permite registrar ingresos y gastos, administrar categorías y visualizar información financiera mediante un dashboard interactivo.

El proyecto fue desarrollado con una arquitectura modular, priorizando la seguridad, la mantenibilidad del código, el rendimiento y la experiencia del usuario.

## Aplicación en producción

Finance Tracker se encuentra desplegado y disponible públicamente.

| Servicio | Plataforma | Enlace |
|---|---|---|
| Frontend | Vercel | [Acceder a Finance Tracker](https://finance-tracker-sigma-khaki.vercel.app/) |
| Backend | Render | [API REST](https://finance-tracker-api-x0y1.onrender.com) |
| Documentación | Swagger UI | [Documentación de la API](https://finance-tracker-api-x0y1.onrender.com/docs) |
| Base de datos | Neon | PostgreSQL en la nube |

> El backend utiliza el plan gratuito de Render, por lo que
> la primera solicitud después de un período de inactividad
> puede demorar aproximadamente un minuto.

## Capturas de pantalla

### Página de bienvenida

![Bienvenida en modo oscuro](screenshots/welcome-dark.png)

![Bienvenida en modo claro](screenshots/welcome-light.png)

### Dashboard financiero

![Dashboard en modo oscuro](screenshots/dashboard-dark.png)

### Gestión de transacciones

![Transacciones](screenshots/transactions.png)

### Administración de categorías

![Categorías](screenshots/categories.png)

## Funcionalidades

- Registro e inicio de sesión de usuarios.
- Autenticación mediante JWT.
- Protección de rutas y aislamiento de datos por usuario.
- Gestión de ingresos y gastos.
- Creación, edición y eliminación de transacciones.
- Administración de categorías personalizadas.
- Dashboard con balance, ingresos y gastos.
- Gráficos de evolución financiera mensual.
- Distribución de gastos por categoría.
- Búsqueda y filtros de transacciones.
- Paginación desde el servidor.
- Diseño responsive.
- Modo claro y oscuro.
- Validación de formularios y notificaciones.

## Tecnologías utilizadas

### Frontend

- React
- TypeScript
- Vite
- Axios
- React Router
- React Hook Form
- Zod
- Recharts
- Lucide React
- Sonner
- CSS

### Backend

- Python
- FastAPI
- SQLAlchemy
- Pydantic
- PostgreSQL
- Alembic
- Psycopg
- PyJWT
- Argon2
- Uvicorn

### Herramientas de desarrollo

- Git y GitHub
- Visual Studio Code
- pgAdmin 4
- Pytest
- Oxlint
- Lighthouse

## Arquitectura

La aplicación utiliza una arquitectura cliente-servidor, comunicando el frontend con el backend mediante una API REST.

El backend está organizado en capas con responsabilidades independientes:

- **Routers:** endpoints HTTP.
- **Services:** lógica de negocio.
- **Models:** representación de entidades de la base de datos.
- **Schemas:** validación y serialización de datos.
- **Security:** autenticación y autorización.
- **Configuration:** configuración del entorno.
- **Migrations:** control de versiones de la base de datos.

El frontend utiliza componentes reutilizables, hooks personalizados, contextos, servicios HTTP y rutas protegidas.

### Arquitectura en producción

```mermaid
flowchart LR
    U[Usuario] --> F["Frontend - Vercel"]
    F -->|HTTPS / API REST| B["Backend - Render"]
    B -->|SQLAlchemy / SSL| D[("PostgreSQL - Neon")]
```

- **Vercel:** alojamiento del frontend desarrollado con React y TypeScript.
- **Render:** ejecución de la API REST desarrollada con FastAPI.
- **Neon:** almacenamiento persistente mediante PostgreSQL.
- **Alembic:** administración de migraciones de la base de datos.

Los entornos de desarrollo y producción utilizan configuraciones
independientes, permitiendo realizar modificaciones y pruebas locales
sin afectar los datos almacenados en producción.

## Estructura del proyecto

```text
finance-tracker/
├── backend/
│   ├── app/
│   │   ├── configuration/
│   │   ├── models/
│   │   ├── routers/
│   │   ├── schemas/
│   │   ├── security/
│   │   ├── services/
│   │   ├── database_connection.py
│   │   └── main.py
│   ├── migrations/
│   ├── tests/
│   ├── .env.example
│   ├── alembic.ini
│   ├── pytest.ini
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── configuration/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── types/
│   │   └── utils/
│   ├── .env.example
│   ├── package.json
│   └── vercel.json
├── screenshots/
├── .gitignore
└── README.md

## Rendimiento y optimización

Durante el desarrollo se implementaron diferentes técnicas de optimización:

- Lazy Loading de páginas.
- Code Splitting.
- Reducción de solicitudes HTTP innecesarias.
- Cancelación de solicitudes obsoletas.
- Debounce en las búsquedas.
- Paginación y filtrado desde PostgreSQL.
- Índices compuestos para consultas frecuentes.
- Separación de lógica mediante hooks personalizados.

### Resultados

| Métrica | Antes | Después |
|---|---:|---:|
| JavaScript principal | 973,11 kB | 364,33 kB |
| Reducción del archivo principal | — | 62,56 % |
| Advertencias de lint | — | 0 |
| Pruebas automatizadas aprobadas | 34 | 39 |

Los tamaños corresponden a compilaciones locales de producción. La reducción indicada corresponde al archivo JavaScript principal, no al tamaño total de la aplicación.

## Seguridad

- Hash de contraseñas mediante Argon2.
- Tokens JWT con expiración.
- Endpoints protegidos mediante autenticación.
- Validación de datos en frontend y backend.
- Aislamiento de información entre usuarios.
- Restricciones de integridad en PostgreSQL.
- Configuración de CORS.
- Variables de entorno excluidas del control de versiones.

## Instalación local

### Requisitos

- Python 3.14
- Node.js
- npm
- PostgreSQL
- Git

### Clonar el repositorio

```bash
git clone https://github.com/Roger-cacere/finance-tracker.git
cd finance-tracker
```

### Configurar el backend

```powershell
cd backend

python -m venv .venv

.\.venv\Scripts\Activate.ps1

python -m pip install -r requirements.txt

Copy-Item .env.example .env
```

Crear una base de datos PostgreSQL llamada `finance_tracker` y completar las variables del archivo `.env`.

Generar una clave JWT segura:

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

Aplicar las migraciones:

```bash
python -m alembic upgrade head
```

Iniciar el servidor:

```bash
python -m uvicorn app.main:app --reload
```

API disponible en:

http://127.0.0.1:8000

Documentación interactiva de la API:

http://127.0.0.1:8000/docs

### Configurar el frontend

Desde otra terminal, ubicada en la raíz del proyecto:

```powershell
cd frontend

npm install

Copy-Item .env.example .env

npm run dev
```

Configurar la variable de entorno `VITE_API_URL` con la dirección del backend.

Aplicación disponible en:

http://localhost:5173

## Pruebas automatizadas

El backend cuenta con 39 pruebas automatizadas que verifican:

- Registro y autenticación.
- Gestión de usuarios.
- Gestión de categorías.
- Gestión de transacciones.
- Validación de datos.
- Aislamiento de información.
- Dashboard financiero.
- Paginación y búsqueda.

Crear una base de datos independiente llamada `finance_tracker_test` antes de ejecutar las pruebas.

Desde el directorio backend:

```bash
python -m pytest
```

### Verificación del frontend

```bash
npm run lint
npm run build
```

## Pruebas funcionales en producción

Se realizaron 16 verificaciones manuales sobre la aplicación desplegada.

| Funcionalidad | Resultado |
|---|---|
| Registro de usuarios | Aprobado |
| Inicio de sesión | Aprobado |
| Creación de categorías | Aprobado |
| Creación de transacciones | Aprobado |
| Cálculos y gráficos del dashboard | Aprobado |
| Edición de transacciones | Aprobado |
| Eliminación de transacciones | Aprobado |
| Búsqueda y filtros | Aprobado |
| Edición de categorías | Aprobado |
| Protección de categorías en uso | Aprobado |
| Modo claro y oscuro | Aprobado |
| Recarga de páginas internas | Aprobado |
| Cierre y recuperación de sesión | Aprobado |
| Persistencia de datos | Aprobado |
| Aislamiento entre usuarios | Aprobado |
| Diseño responsive | Aprobado |

**Resultado: 16 de 16 verificaciones aprobadas.**

Estas verificaciones complementan las 39 pruebas automatizadas
del backend.
Las pruebas automatizadas deben ejecutarse exclusivamente sobre
la base de datos local de pruebas, nunca sobre producción.

## Estado del proyecto

- [x] Desarrollo del backend.
- [x] Desarrollo del frontend.
- [x] Autenticación y autorización.
- [x] Integración con PostgreSQL.
- [x] 39 pruebas automatizadas aprobadas.
- [x] Optimización del rendimiento.
- [x] Base de datos desplegada en Neon.
- [x] Backend desplegado en Render.
- [x] Frontend desplegado en Vercel.
- [x] 16 pruebas funcionales en producción aprobadas.
- [x] Documentación del proyecto.
- [x] Incorporación al portfolio personal.

**Estado actual: proyecto finalizado y desplegado en producción.**

## Autor

**Roger Caceres**

Estudiante de Ingeniería en Sistemas de Información — Universidad Tecnológica Nacional, Facultad Regional Buenos Aires.

Proyecto personal desarrollado para aplicar conocimientos de desarrollo full stack, arquitectura de software, bases de datos, seguridad y optimización de aplicaciones web.

[GitHub](https://github.com/Roger-cacere)