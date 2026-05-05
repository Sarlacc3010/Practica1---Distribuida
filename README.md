# Star Wars Fullstack App 🌟

Aplicación fullstack completa para explorar y gestionar personajes de Star Wars, con frontend React, backend Node.js/Express, base de datos MongoDB y orquestación con Docker Compose.

## 📋 Características

- **Frontend React** con Vite - Interfaz moderna y responsiva
- **Backend Node.js/Express** - API RESTful
- **MongoDB** - Base de datos NoSQL
- **Integración con SWAPI** - API pública de Star Wars
- **Docker Compose** - Orquestación de servicios
- **Hot Reload** - Desarrollo en tiempo real

## 🏗️ Estructura del Proyecto

```
Practica1-Distribuida/
├── backend/                 # Servidor Node.js/Express
│   ├── src/
│   │   ├── server.js       # Punto de entrada del servidor
│   │   ├── models/         # Modelos de MongoDB
│   │   ├── controllers/    # Controladores de rutas
│   │   └── routes/         # Definición de rutas API
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
├── frontend/                # Aplicación React + Vite
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── components/     # Componentes React
│   │   └── App.css
│   ├── index.html
│   ├── package.json
│   ├── Dockerfile
│   └── vite.config.js
├── docker-compose.yml       # Orquestación de servicios
└── README.md
```

## 📦 Requisitos

- Docker
- Docker Compose
- Node.js 18+ (opcional, si quieres ejecutar local)
- npm o yarn (opcional, si quieres ejecutar local)

## 🚀 Instalación y Ejecución

### Opción 1: Con Docker Compose (Recomendado)

1. **Clonar el repositorio**
```bash
git clone https://github.com/Sarlacc3010/Practica1---Distribuida.git
cd Practica1-Distribuida
```

2. **En la rama dev** (Ya estás aquí)
```bash
git checkout dev
```

3. **Crear archivo .env**
```bash
cp .env.example .env
```

4. **Iniciar los servicios**
```bash
docker-compose up -d
```

5. **Acceder a la aplicación**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Base de datos: localhost:27017

### Opción 2: Ejecución Local

#### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

#### MongoDB
Asegúrate de tener MongoDB ejecutándose localmente en el puerto 27017

## 🔌 API Endpoints

### Personajes SWAPI (API Externa)
- **GET** `/api/star-wars/characters` - Obtener personajes de SWAPI (con paginación)
- **GET** `/api/star-wars/characters/:id` - Obtener un personaje específico

### Personajes Locales (BD)
- **GET** `/api/characters` - Obtener todos los personajes guardados
- **GET** `/api/characters/:id` - Obtener un personaje por ID
- **POST** `/api/characters` - Crear un nuevo personaje
- **PUT** `/api/characters/:id` - Actualizar un personaje
- **DELETE** `/api/characters/:id` - Eliminar un personaje

### Health Check
- **GET** `/api/health` - Verificar estado del backend

## 📚 Tecnologías Utilizadas

### Frontend
- React 18.2.0
- Vite
- CSS3

### Backend
- Node.js
- Express
- Mongoose (ODM para MongoDB)
- Axios (HTTP Client)
- CORS

### Base de Datos
- MongoDB 7.0

### DevOps
- Docker
- Docker Compose
- Git

## 🌳 Variables de Entorno

Copia el archivo `.env.example` a `.env` y configura:

```env
# Backend
PORT=5000
MONGODB_URI=mongodb://admin:password123@mongodb:27017/star-wars-db?authSource=admin
NODE_ENV=development
SWAPI_BASE_URL=https://swapi.dev/api

# Frontend
VITE_API_URL=http://localhost:5000

# Base de Datos
MONGO_INITDB_ROOT_USERNAME=admin
MONGO_INITDB_ROOT_PASSWORD=password123
MONGO_INITDB_DATABASE=star-wars-db
```

## 🐳 Comandos Docker

```bash
# Iniciar servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb

# Detener servicios
docker-compose down

# Reconstruir imágenes
docker-compose up --build

# Eliminar volúmenes (¡Cuidado! Elimina los datos)
docker-compose down -v
```

## 💻 Desarrollo

La aplicación está configurada con hot reload para desarrollo:

- **Frontend**: Los cambios en `frontend/src` se reflejan automáticamente
- **Backend**: Los cambios en `backend/src` se reflejan automáticamente con nodemon

## 📝 Flujo de Trabajo con Git

```bash
# Asegurarse de estar en rama dev
git checkout dev

# Hacer cambios y hacer commit
git add .
git commit -m "Descripción del cambio"

# Push a rama dev
git push origin dev

# Para hacer PR a main
# Ir a GitHub y crear Pull Request desde dev hacia main
```

## 🤝 Contribución

1. Asegúrate de estar en la rama `dev`
2. Crea una rama feature: `git checkout -b feature/nueva-funcionalidad`
3. Haz cambios y commits
4. Push a GitHub
5. Abre un Pull Request hacia `dev`

## 📞 Soporte

Si encuentras problemas, verifica:
1. Que Docker y Docker Compose estén instalados
2. Que los puertos 3000, 5000 y 27017 estén disponibles
3. Los logs con `docker-compose logs`

## 📄 Licencia

Este proyecto está bajo licencia MIT.

---

**Rama Actual**: dev
**Última Actualización**: 2026