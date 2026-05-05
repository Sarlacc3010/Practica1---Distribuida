# 📖 Guía de Instalación - Star Wars Fullstack App

## Requisitos Previos

- **Docker** (versión 20.10 o superior)
- **Docker Compose** (versión 1.29 o superior)
- **Git** (para clonar el repositorio)

### Verificar Instalaciones

```bash
docker --version
docker-compose --version
git --version
```

## Pasos de Instalación

### 1️⃣ Clonar el Repositorio

```bash
cd tu-carpeta-de-proyectos
git clone https://github.com/Sarlacc3010/Practica1---Distribuida.git
cd Practica1-Distribuida
```

### 2️⃣ Verificar Rama

Asegúrate de estar en la rama `dev`:

```bash
git branch
# Deberías ver:
# * dev
#   main

# Si no estás en dev, cambia:
git checkout dev
```

### 3️⃣ Configurar Variables de Entorno

```bash
# En Windows (PowerShell)
Copy-Item .env.example .env

# En macOS/Linux
cp .env.example .env
```

Edita el archivo `.env` si necesitas cambiar alguna configuración (opcional, los valores por defecto funcionan).

### 4️⃣ Iniciar la Aplicación

**Opción A: Comandos Docker Compose**
```bash
docker-compose up -d
```

**Opción B: Usar el script de inicio** (Linux/macOS)
```bash
chmod +x start.sh
./start.sh
```

**Opción C: Usar npm** (requiere instalar dependencias globales)
```bash
npm start
```

### 5️⃣ Verificar que Funciona

Espera 10-15 segundos a que los servicios se inicien, luego:

1. **Frontend**: Abre http://localhost:3000 en tu navegador
2. **Backend**: Prueba http://localhost:5000/api/health
3. **MongoDB**: Debería estar en localhost:27017

### 6️⃣ Ver Logs

Si algo no funciona, revisar los logs:

```bash
# Todos los logs
docker-compose logs -f

# Logs específicos
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb
```

## Solución de Problemas

### ❌ El puerto 3000 o 5000 ya está en uso

**Solución**: Cambia los puertos en `docker-compose.yml`:
```yaml
frontend:
  ports:
    - "3001:3000"  # Cambiar 3000 por otro puerto

backend:
  ports:
    - "5001:5000"  # Cambiar 5000 por otro puerto
```

### ❌ MongoDB no conecta

**Solución**: Asegúrate que MongoDB está en estado `healthy`:
```bash
docker-compose ps
# Verifica que mongodb tiene estado "healthy"
```

Si no, reinicia:
```bash
docker-compose restart mongodb
```

### ❌ webpack o node_modules error

**Solución**: Limpia y reconstruye:
```bash
docker-compose down -v
docker-compose up --build -d
```

### ❌ Cambios en código no se reflejan

Esto puede ocurrir con hot reload. Intenta:
```bash
docker-compose restart backend
docker-compose restart frontend
```

## Primeros Pasos en la App

1. **Ve a Frontend**: http://localhost:3000
2. **Haz clic en "API Star Wars (SWAPI)"** para ver personajes de la API externa
3. **Haz clic en "Mi Base de Datos"** para agregar personajes locales
4. **Completa el formulario** con datos de un personaje
5. **Haz clic en "Guardar Personaje"**

¡Listo! Ya tienes personajes en tu base de datos local.

## Comandos Útiles

```bash
# Iniciar servicios
docker-compose up -d

# Detener servicios
docker-compose down

# Ver estado
docker-compose ps

# Ver logs en tiempo real
docker-compose logs -f

# Reconstruir imágenes
docker-compose up --build -d

# Limpiar todo (¡Cuidado! Elimina datos de BD)
docker-compose down -v

# Acceder a MongoDB desde línea de comandos
docker exec -it mongodb-container mongosh -u admin -p password123
```

## Estructura de Datos

### Base de Datos: `star-wars-db`

#### Colección: `characters`
```json
{
  "_id": "ObjectId",
  "swapiId": "1",
  "name": "Luke Skywalker",
  "height": "172",
  "mass": "77",
  "hairColor": "blond",
  "skinColor": "fair",
  "eyeColor": "blue",
  "birthYear": "19BBY",
  "gender": "male",
  "createdAt": "2026-04-08T12:00:00.000Z"
}
```

## Desarrollo

### Hacer cambios en Frontend
Los cambios en `frontend/src` se reflejan automáticamente (hot reload).

### Hacer cambios en Backend
Los cambios en `backend/src` se reflejan automáticamente con nodemon.

### Agregar dependencias

**Frontend**:
```bash
docker-compose exec frontend npm install nombre-paquete
```

**Backend**:
```bash
docker-compose exec backend npm install nombre-paquete
```

## Workflow con Git

```bash
# Asegúrate de estar en dev
git checkout dev

# Ver cambios
git status

# Agregar cambios
git add .

# Hacer commit
git commit -m "Descripción del cambio"

# Subir cambios
git push origin dev
```

## 🎉 ¡Listo!

Ya tienes tu aplicación fullstack ejecutándose. Si necesitas ayuda o encuentras errores, revisa los logs o abre un issue en GitHub.

Para más información, ve a [README.md](README.md).
