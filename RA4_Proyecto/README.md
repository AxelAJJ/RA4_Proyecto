# RA4 – Proyecto Orquestado con Docker

Sistema sencillo de **registro de usuarios** con arquitectura Full Stack, empaquetado en contenedores:

| Servicio   | Tecnología                         | Puerto |
|------------|------------------------------------|--------|
| `frontend` | React + Vite (Node.js 22)          | 5173   |
| `backend`  | Django + Django REST Framework     | 8000   |
| `db`       | MySQL 8.0 (con volumen persistente)| interno |

Los tres contenedores se comunican por la red interna `red_ra4`.

## Requisitos

- [Docker](https://docs.docker.com/get-docker/) y Docker Compose v2 (incluido en Docker Desktop).
- No necesitas instalar Python, Node ni MySQL.

## Cómo ejecutarlo

1. Clona el repositorio y entra a la carpeta del proyecto.
2. Crea tu archivo de variables de entorno a partir del ejemplo:

   ```bash
   cp .env.example .env        # Linux / macOS / Git Bash
   copy .env.example .env      # Windows (CMD)
   ```

   Edita `.env` y cambia las contraseñas y la clave secreta.

3. Levanta todo con un solo comando:

   ```bash
   docker compose up --build
   ```

4. Abre en el navegador:

   - Frontend: <http://localhost:5173>
   - Swagger (documentación de la API): <http://localhost:8000/swagger/>
   - API: <http://localhost:8000/api/usuarios/>

Para ver los contenedores activos: `docker ps`

## Prueba de persistencia

1. Registra un usuario desde <http://localhost:5173>.
2. Apaga los contenedores (**sin** `-v`):

   ```bash
   docker compose down
   ```

3. Vuelve a encenderlos:

   ```bash
   docker compose up
   ```

4. Recarga la página: el usuario sigue en la lista, porque los datos viven en el volumen `mysql_data`.

> ⚠️ **No uses `docker compose down -v`**: la opción `-v` elimina el volumen y borra todos los datos.

## Estructura

```
RA4_Proyecto/
├── backend/            # Django + DRF (Dockerfile, requirements.txt)
├── frontend/           # React + Vite (Dockerfile)
├── docker-compose.yml  # Orquesta db, backend y frontend
├── .env.example        # Plantilla de variables de entorno
├── .dockerignore
├── .gitignore
└── README.md
```

## Endpoints principales

| Método | Ruta                 | Descripción              |
|--------|----------------------|--------------------------|
| GET    | `/api/usuarios/`     | Lista los usuarios       |
| POST   | `/api/usuarios/`     | Registra un usuario      |
| GET    | `/api/usuarios/{id}/`| Consulta un usuario      |
| DELETE | `/api/usuarios/{id}/`| Elimina un usuario       |

## Seguridad

Las contraseñas y la clave secreta de Django se leen del archivo `.env`, que está en `.gitignore` y **no** se sube a GitHub. Solo se incluye `.env.example` con valores de ejemplo.
