# 🚀 Sistema de Gestión de Empleados RH - Django & React

Un sistema moderno y completo de gestión de recursos humanos con interfaz bonita y funcionalidad CRUD completa.

## 📋 Características

✅ **CRUD Completo**: Crear, Leer, Actualizar y Eliminar empleados  
✅ **Diseño Responsivo**: Interfaz moderna y atractiva  
✅ **Estadísticas en Tiempo Real**: Total de empleados, salarios totales y promedio  
✅ **Validaciones**: En frontend y backend  
✅ **Modales Interactivos**: Formularios elegantes con confirmaciones  
✅ **API REST**: Endpoints completos para todas las operaciones  
✅ **CORS Configurado**: Comunicación frontend-backend sin problemas  

---

## 🛠️ Requisitos Previos

- **Python 3.8+**
- **Node.js 14+** y **pnpm**
- **SQL Server 2022** (u otra BD configurada)
- **Git** (opcional)

---

## 📦 Instalación

### 1. Backend (Django)

```bash
# Navegar a la carpeta del proyecto
cd c:\Users\Admin\Desktop\Programacion\rh_django

# Crear entorno virtual (si no existe)
python -m venv .venv

# Activar entorno virtual
# En Windows:
.venv\Scripts\activate
# O en PowerShell:
(.venv/Scripts/Activate.ps1)

# Instalar dependencias
pip install -r requirements.txt

# Realizar migraciones
python manage.py migrate

# Crear superusuario (opcional, para admin)
python manage.py createsuperuser

# Iniciar servidor Django
python manage.py runserver 0.0.0.0:8000
```

El backend estará disponible en: **http://localhost:8000**

### 2. Frontend (React + Vite)

```bash
# En otra terminal, navegar a la carpeta frontend
cd c:\Users\Admin\Desktop\Programacion\rh_django\frontend

# Instalar dependencias (si no están instaladas)
pnpm install

# Iniciar servidor de desarrollo
pnpm dev
```

El frontend estará disponible en: **http://localhost:5173**

---

## 🔗 API Endpoints

### Base URL: `http://localhost:8000/api/empleados/`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| **GET** | `/` | Obtener todos los empleados |
| **POST** | `/` | Crear nuevo empleado |
| **GET** | `/{id}/` | Obtener empleado por ID |
| **PUT** | `/{id}/` | Actualizar empleado completo |
| **PATCH** | `/{id}/` | Actualizar parcialmente empleado |
| **DELETE** | `/{id}/` | Eliminar empleado |

---

## 📨 Estructura de Datos

### Request para crear/actualizar empleado:

```json
{
  "nombre": "Juan Pérez",
  "departamento": "Ventas",
  "sueldo": 2500.50
}
```

### Response (GET):

```json
{
  "idEmpleado": 1,
  "nombre": "Juan Pérez",
  "departamento": "Ventas",
  "sueldo": "2500.50"
}
```

---

## 🧪 Pruebas con Postman

Se incluye un archivo de colección de Postman: **`postman_collection.json`**

### Importar en Postman:

1. Abre **Postman**
2. Ve a **Archivo** → **Importar**
3. Selecciona el archivo `postman_collection.json`
4. ¡Listo! Ya tienes todas las peticiones configuradas

### Peticiones Disponibles:

- ✅ **Listar todos los empleados** (GET)
- ✅ **Crear nuevo empleado** (POST)
- ✅ **Obtener empleado por ID** (GET)
- ✅ **Actualizar empleado** (PUT)
- ✅ **Actualizar parcialmente** (PATCH)
- ✅ **Eliminar empleado** (DELETE)
- ✅ **Ejemplos de datos** (3 ejemplos listos para crear)

---

## 🎨 Características del Frontend

### Interfaz de Usuario:

- **Header Elegante**: Título y descripción del sistema
- **Estadísticas**: Muestra en tiempo real:
  - Total de empleados
  - Total en salarios
  - Promedio de salario por empleado
  
- **Botón para Crear**: Abre un modal bonito para crear empleados

- **Tabla Responsiva**: 
  - Listado completo de empleados
  - Acciones: Editar y Eliminar
  - Formato mejorado de moneda para salarios

- **Modales Interactivos**:
  - Modal para crear/editar empleados
  - Modal de confirmación para eliminar
  - Validaciones en tiempo real

- **Alertas Visuales**:
  - Éxito (verde)
  - Error (rojo)
  - Información (azul)

---

## ⚙️ Configuración

### Variables de Entorno (Opcional)

Puedes configurar variables en `settings.py`:

```python
DB_ENGINE = 'mssql'  # mssql, mysql, postgres, sqlite3
DB_NAME = 'gestion_empleados'
DB_HOST = 'DESKTOP-8S6S2G8'
```

### CORS Configurado:

Los siguientes orígenes están permitidos:
- `http://localhost:4200` (Angular)
- `http://localhost:5173` (Vite)

Para agregar más, edita `settings.py`:

```python
CORS_ALLOWED_ORIGINS = [
    'http://localhost:4200',
    'http://localhost:5173',
    # Agregar aquí más orígenes si es necesario
]
```

---

## 🐛 Troubleshooting

### Error: "Could not connect to database"

```bash
# Asegúrate de que SQL Server esté corriendo
# Verifica la configuración en settings.py
python manage.py migrate --verbosity 2
```

### Error: "CORS policy error"

Verifica que:
- Django se ejecuta en `http://localhost:8000`
- Frontend se ejecuta en `http://localhost:5173`
- La URL está en `CORS_ALLOWED_ORIGINS` en `settings.py`

### Error: "Module not found"

```bash
# Reinstala las dependencias
pip install -r requirements.txt

# Para frontend
cd frontend && pnpm install
```

### Puerto 8000 ya en uso

```bash
# Cambiar a otro puerto
python manage.py runserver 8080
# Luego actualiza la URL en App.jsx: `http://localhost:8080/api/empleados/`
```

---

## 📁 Estructura de Carpetas

```
rh_django/
├── db.sqlite3              # Base de datos (SQLite por defecto)
├── manage.py               # Manage script de Django
├── requirements.txt        # Dependencias Python
├── postman_collection.json # Colección Postman
├── README.md              # Este archivo
│
├── empleados/             # App de empleados
│   ├── models.py          # Modelo de datos
│   ├── serializers.py     # Serializadores DRF
│   ├── views.py           # Vistas de API
│   ├── urls.py            # URLs de la app
│   └── migrations/        # Migraciones de BD
│
├── rh_django/             # Configuración principal
│   ├── settings.py        # Configuración de Django
│   ├── urls.py            # URLs principales
│   ├── asgi.py            # ASGI app
│   └── wsgi.py            # WSGI app
│
└── frontend/              # Frontend React
    ├── package.json       # Dependencias Node
    ├── vite.config.js    # Configuración Vite
    └── src/
        ├── App.jsx        # Componente principal
        ├── index.css      # Estilos
        └── main.jsx       # Punto de entrada
```

---

## 🚀 Próximos Pasos

- [ ] Agregar autenticación JWT
- [ ] Implementar paginación
- [ ] Agregar filtros y búsqueda
- [ ] Exportar datos a Excel/PDF
- [ ] Temas oscuro/claro
- [ ] Notificaciones en tiempo real

---

## 📝 Licencia

Proyecto libre para uso educativo y comercial.

---

## 👨‍💻 Soporte

Para problemas o dudas:
1. Revisa el archivo de Troubleshooting arriba
2. Verifica que Django y Node.js estén instalados correctamente
3. Asegúrate que los puertos 8000 y 5173 estén disponibles

¡Que disfrutes usando el sistema! 🎉

---

**Última actualización**: 2026-05-24
