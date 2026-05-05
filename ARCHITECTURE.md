# 🏗️ Arquitectura - Star Wars Fullstack App

## Diagrama General del Sistema

```
┌─────────────────────────────────────────────────────────────────┐
│                       INTERNET / USUARIO                         │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
        ┌───────────▼──────────┐  ┌──▼──────────────────┐
        │   FRONTEND (React)   │  │  SWAPI API Externa   │
        │   localhost:3000     │  │  swapi.dev/api       │
        │                      │  │                      │
        │ ┌──────────────────┐ │  └─────────────────────┘
        │ │ App Component    │ │         │
        │ ├──────────────────┤ │         │
        │ │ -CharacterList   │ │         │ (GET /people)
        │ │ -CharacterForm   │ │         │
        │ └──────────────────┘ │         │
        │                      │         │
        │ (hot reload enabled) │         │
        └───────────┬──────────┘         │
                    │                     │
        HTTP/REST   │ (axios)              │
                    ▼                      ▼
        ┌─────────────────────────────────────────┐
        │      BACKEND (Node.js/Express)          │
        │      localhost:5000                     │
        │                                         │
        │  ┌────────────────────────────────────┐ │
        │  │ ROUTES                              │ │
        │  │ /api/health - Health check         │ │
        │  │ /api/star-wars/* - SWAPI proxy     │ │
        │  │ /api/characters* - CRUD local      │ │
        │  └────────────────────────────────────┘ │
        │                 ▼                       │
        │  ┌────────────────────────────────────┐ │
        │  │ CONTROLLERS                         │ │
        │  │ starWarsController - Lógica SWAPI  │ │
        │  │ characterController - BD local      │ │
        │  └────────────────────────────────────┘ │
        │                 ▼                       │
        │  ┌────────────────────────────────────┐ │
        │  │ MODELS (Mongoose)                   │ │
        │  │ Character Schema                    │ │
        │  └────────────────────────────────────┘ │
        │                                         │
        └──────────────────┬──────────────────────┘
                           │
        ┌──────────────────┴──────────────────┐
        │  Mongoose (MongoDB Driver)          │
        │                                     │
        ▼                                     ▼
    ┌─────────────────────┐         ┌────────────────┐
    │   MONGODB 7.0       │         │   SWAPI API    │
    │   Container         │         │   (Externa)    │
    │   localhost:27017   │         │                │
    │                     │         │                │
    │ Database: sw-db     │         │ Datos públicos │
    │ Collections:        │         │ Personajes SW  │
    │  - characters       │         │                │
    │  - (otros)          │         │                │
    │                     │         │                │
    └─────────────────────┘         └────────────────┘
```

## Flujo de Datos

### 1. Ver Personajes SWAPI (API Externa)

```
Usuario
  │
  └─▶ Frontend (GET /api/star-wars/characters)
      │
      └─▶ Backend (starWarsController)
          │
          └─▶ SWAPI API (https://swapi.dev/api/people)
              │
              └─▶ Backend (respuesta)
                  │
                  └─▶ Frontend (renderizar)
```

### 2. Guardar Personaje Localmente

```
Usuario (formulario)
  │
  └─▶ Frontend (POST /api/characters + JSON)
      │
      └─▶ Backend (starWarsController.saveCharacter)
          │
          └─▶ Mongoose (Character.save())
              │
              └─▶ MongoDB (guardar documento)
                  │
                  └─▶ Backend (confirmación)
                      │
                      └─▶ Frontend (actualizar lista)
```

### 3. Arquitectura en Capas del Backend

```
ROUTES LAYER
    │
    ├─ /api/star-wars/*
    ├─ /api/characters/*
    └─ /api/health
    
    ▼

CONTROLLERS LAYER
    │
    ├─ starWarsController
    │  ├─ getAllCharactersFromSWAPI()
    │  ├─ getCharacterFromSWAPI()
    │  └─ saveCharacter()
    │
    └─ (más controladores)
    
    ▼

DATABASE LAYER (Mongoose)
    │
    ├─ Models
    │  ├─ Character.js (schema)
    │  └─ (más modelos)
    │
    └─ MongoDB

```

## Stack Tecnológico por Capas

### Frontend
```
┌─────────────────────────────┐
│        React 18.2.0         │ (UI Framework)
├─────────────────────────────┤
│       Vite 5.0.0            │ (Build tool)
├─────────────────────────────┤
│       Axios                 │ (HTTP Client)
├─────────────────────────────┤
│       CSS3                  │ (Styling)
└─────────────────────────────┘
```

### Backend
```
┌─────────────────────────────┐
│      Node.js 18-alpine      │ (Runtime)
├─────────────────────────────┤
│    Express 4.18.2           │ (Web Framework)
├─────────────────────────────┤
│    Mongoose 7.5.0           │ (ODM)
├─────────────────────────────┤
│    Axios 1.6.2              │ (API Client)
├─────────────────────────────┤
│    CORS                     │ (Cross-origin)
├─────────────────────────────┤
│    dotenv                   │ (Env vars)
└─────────────────────────────┘
```

### Database
```
┌─────────────────────────────┐
│      MongoDB 7.0            │ (Database)
├─────────────────────────────┤
│   Alpine Linux              │ (Container OS)
└─────────────────────────────┘
```

## Docker Compose Services

```
┌─────────────────────────────────────────┐
│      Docker Compose Network             │
│      (star-wars-network)                │
├─────────────────────────────────────────┤
│                                         │
│  ┌──────────────────────────────────┐   │
│  │  frontend-container              │   │
│  │  Port: 3000                      │   │
│  │  Vite dev server                 │   │
│  └──────────────────────────────────┘   │
│                                         │
│  ┌──────────────────────────────────┐   │
│  │  backend-container               │   │
│  │  Port: 5000                      │   │
│  │  Express + nodemon               │   │
│  └──────────────────────────────────┘   │
│                                         │
│  ┌──────────────────────────────────┐   │
│  │  mongodb-container               │   │
│  │  Port: 27017                     │   │
│  │  MongoDB + volumes               │   │
│  └──────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

## Base de Datos - MongoDB

### Estructura de Datos

```
Servidor: mongodb
Puerto: 27017 (interno), accesible desde otros containers
Usuario: admin
Contraseña: password123

Base de Datos: star-wars-db
│
└─ Colección: characters
   │
   └─ Documentos:
      {
        _id: ObjectId,
        swapiId: "1",
        name: "Luke Skywalker",
        height: "172",
        mass: "77",
        hairColor: "blond",
        skinColor: "fair",
        eyeColor: "blue",
        birthYear: "19BBY",
        gender: "male",
        films: ["URL1", "URL2"],
        homeworld: "URL",
        createdAt: ISODate
      }
```

## Ciclo de Vida de la Aplicación

### Inicio del Container
```
docker-compose up -d
        │
        ├─▶ Crea network: star-wars-network
        │
        ├─▶ Inicia mongodb
        │   ├─ Crea inyección de variables
        │   ├─ Monta volúmenes
        │   └─ Espera health check
        │
        ├─▶ Inicia backend (después de MongoDB)
        │   ├─ npm install
        │   ├─ npm run dev (nodemon)
        │   ├─ Conecta a MongoDB
        │   └─ Escucha puerto 5000
        │
        └─▶ Inicia frontend (después de backend)
            ├─ npm install
            ├─ npm run dev (Vite)
            ├─ Configura proxy a backend
            └─ Escucha puerto 3000
```

## Flujo HTTPde Comunicación

### Interno (dentro de Docker)
```
Frontend (3000)
    ├─ Proxy: /api/* → http://backend:5000/api/*
    └─ Direct: /api/star-wars/* → Backend
        │
        └─ Backend (5000)
            ├─ Local request → MongoDB
            └─ External request → SWAPI API
```

### Externo (desde el navegador)
```
Browser (cliente)
    ├─ http://localhost:3000 (Frontend)
    └─ http://localhost:5000/api/* (Backend directo)
```

## Ventajas de esta Arquitectura

✅ **Escalabilidad**: Servicios independientes y aislados
✅ **Desarrollo**: Hot reload en frontend y backend
✅ **Portabilidad**: Same stack en cualquier máquina con Docker
✅ **Aislamiento**: Cada servicio en su propio container
✅ **Redes**: Los containers se comunican por nombre de servicio
✅ **Persistencia**: Volúmenes para MongoDB
✅ **Monitoreo**: Fácil acceso a logs de cada servicio

## Recomendaciones para Producción

```
⚠️  IMPORTANTE PARA PRODUCCIÓN:

❌ No usar credenciales por defecto (MongoDB)
❌ No exponer puertos innecesarios
❌ No usar volúmenes en localhost
❌ Implementar HTTPS/SSL
❌ Agregar autenticación en API
❌ Usar variables de entorno seguras
❌ Implementar rate limiting
❌ Agregar logs centralizados
✅ Leer deployment_guide.md cuando esté disponible
```
