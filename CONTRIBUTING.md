# 🤝 Contribuciones - Star Wars Fullstack App

¡Gracias por tu interés en contribuir! Aquí están las guías para mantener el proyecto limpio y bien organizado.

## 📋 Antes de Empezar

1. **Lee el README.md** y el INSTALL.md
2. **Verifica que la rama dev está actualizada**
3. **Asegúrate de tener Docker y Docker Compose instalados**

## 🔄 Flujo de Trabajo

### 1. Actualizar rama dev

```bash
git checkout dev
git pull origin dev
```

### 2. Crear rama feature

```bash
git checkout -b feature/tu-funcionalidad
```

### Ejemplos de nombres:
- `feature/agregar-filtro-personajes`
- `feature/mejorar-interfaz-formulario`
- `bugfix/arreglar-conexion-mongodb`
- `docs/actualizar-readme`

### 3. Hacer cambios

Edita los archivos necesarios. Los cambios se reflejan automáticamente gracias a hot reload.

**Para Frontend**: `frontend/src/**`
**Para Backend**: `backend/src/**`

### 4. Probar cambios

```bash
# Ver que todo funciona
docker-compose logs -f

# Probar endpoints
curl http://localhost:5000/api/health
```

### 5. Commit con mensaje descriptivo

```bash
git add .
git commit -m "type: descripción corta

Descripción más detallada si es necesario.
- Cambio 1
- Cambio 2"
```

**Tipos de commits**:
- `feat`: Nueva funcionalidad
- `fix`: Corrección de bug
- `refactor`: Cambio de código sin cambiar funcionalidad
- `docs`: Cambios de documentación
- `style`: Cambios de formato/estilo
- `test`: Agregar o actualizar tests
- `chore`: Cambios configuración

### 6. Push a GitHub

```bash
git push origin feature/tu-funcionalidad
```

### 7. Crear Pull Request

1. Ve a GitHub
2. Verás un banner sugiriendo crear PR
3. Haz clic en "Compare & pull request"
4. Asegúrate que:
   - **Base branch**: dev
   - **Compare branch**: feature/tu-funcionalidad
5. Completa el formato de PR:

```markdown
## Descripción
¿Qué cambios hace este PR?

## Tipo de cambio
- [ ] Nuevo feature
- [ ] Bug fix
- [ ] Documentación
- [ ] Refactoring

## Testing
- [ ] He testado esto localmente
- [ ] He probado los endpoints

## Checklist
- [ ] Mi código sigue el estilo del proyecto
- [ ] He actualizado la documentación
- [ ] No hay conflictos con main
```

6. Solicita revisión de un compañero
7. Una vez aprobado, se fusionará a `dev`

## 📁 Estructura y Convenciones

### Frontend

```
frontend/src/
├── App.jsx           # Componente principal
├── main.jsx          # Punto de entrada
├── App.css           # Estilos globales
├── index.css         # Reset CSS
└── components/
    ├── CharacterList.jsx
    ├── CharacterList.css
    ├── CharacterForm.jsx
    └── CharacterForm.css
```

**Convenciones**:
- Componentes: PascalCase (`CharacterList.jsx`)
- Archivos CSS: mismo nombre del componente
- Props: camelCase
- Constantes: UPPER_SNAKE_CASE

### Backend

```
backend/src/
├── server.js         # Punto de entrada
├── models/
│   └── Character.js
├── controllers/
│   └── starWarsController.js
└── routes/
    ├── starWars.js
    └── characters.js
```

**Convenciones**:
- Modelos: PascalCase + nombre singular (`Character.js`)
- Controladores: camelCase + "Controller"
- Rutas: descriptivas en minúsculas
- Variables: camelCase

## 🧪 Testing

No es obligatorio, pero se aprecia:

```bash
# Backend (si tienes tests)
npm test

# Frontend (si tienes tests)
npm test
```

## 📝 Documentación

Si haces cambios importantes:

1. **Actualiza README.md** si cambias funcionalidad
2. **Actualiza INSTALL.md** si cambias setup
3. **Añade comentarios** en código complejo
4. **Documenta nuevos endpoints** en un archivo ENDPOINTS.md

## 🚀 Despliegue

Cuando se haga PR a `main`:
- Se ejecutarán tests automáticos
- Se verificará la calidad del código
- Se requiere aprobación de al menos 1 revisor

## ❌ Qué NO Hacer

- ❌ No hagas commit de `.env` (usa `.env.example`)
- ❌ No hagas commit de `node_modules`
- ❌ No cambies directamente en `main` (siempre usa rama feature + PR)
- ❌ No ignores los cambios de linting o tests fallidos
- ❌ No mezeles múltiples funcionalidades en un PR (un feature = un PR)

## 🐛 Reportar Bugs

1. Ve a "Issues" en GitHub
2. Crea un nuevo issue con título descriptivo
3. Proporciona:
   - Descripción del bug
   - Pasos para reproducirlo
   - Comportamiento esperado vs actual
   - Screenshots si aplica
   - Logs de error

## 💬 Comunicación

- Usa el canal de Discord/Slack del equipo
- Comenta en los PRs de forma constructiva
- Sé respetuoso y profesional

## 📚 Recursos Útiles

- [Git Guide](https://git-scm.com/doc)
- [React Docs](https://react.dev)
- [Express Docs](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [Docker Docs](https://docs.docker.com)

## ✨ ¡Gracias por Contribuir!

Tus contribuciones hacen que este proyecto sea mejor. Si tienes sugerencias sobre esta guía, crea un issue o un PR.

---

**Rama principal**: `main`
**Rama desarrollo**: `dev`
**Política de branches**: `feature/*`, `bugfix/*` → `dev` → `main`
