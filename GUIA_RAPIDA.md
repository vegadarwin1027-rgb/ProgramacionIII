# ⚡ GUÍA RÁPIDA - Empezar en 5 minutos

## Paso 1: Backend (Terminal 1)

```powershell
cd c:\Users\Admin\Desktop\Programacion\rh_django
.venv\Scripts\activate
python manage.py runserver
```

**✅ Django corriendo en**: http://localhost:8000

---

## Paso 2: Frontend (Terminal 2)

```powershell
cd c:\Users\Admin\Desktop\Programacion\rh_django\frontend
pnpm dev
```

**✅ Frontend corriendo en**: http://localhost:5173

---

## Paso 3: ¡Abre el navegador!

Abre tu navegador en: **http://localhost:5173**

¡Ya está! 🎉

---

## 🧪 Probar la API

### Opción 1: Con Postman

1. Abre **Postman**
2. Importa `postman_collection.json` (Archivo → Importar)
3. ¡Listo! Todas las peticiones están configuradas

### Opción 2: Con cURL (Terminal)

```bash
# Obtener todos los empleados
curl http://localhost:8000/api/empleados/

# Crear nuevo empleado
curl -X POST http://localhost:8000/api/empleados/ \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Juan","departamento":"Ventas","sueldo":2500}'

# Obtener empleado con ID 1
curl http://localhost:8000/api/empleados/1/

# Actualizar empleado con ID 1
curl -X PUT http://localhost:8000/api/empleados/1/ \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Juan Pérez","departamento":"RH","sueldo":3000}'

# Eliminar empleado con ID 1
curl -X DELETE http://localhost:8000/api/empleados/1/
```

---

## 📊 Lo que puedes hacer en el Frontend

✅ **Crear empleados** - Botón "Crear Nuevo Empleado"  
✅ **Ver lista** - Tabla completa de empleados  
✅ **Editar** - Botón "Editar" en cada fila  
✅ **Eliminar** - Botón "Eliminar" con confirmación  
✅ **Estadísticas** - Total, salarios y promedio en tiempo real  

---

## 🐛 Si algo no funciona

| Problema | Solución |
|----------|----------|
| "No puedo conectar a http://localhost:5173" | Verifica que terminal 2 esté ejecutando `pnpm dev` |
| "Error de CORS" | Verifica que Django esté en puerto 8000 |
| "Base de datos no encontrada" | Ejecuta `python manage.py migrate` |
| "Puerto 8000 en uso" | Usa otro puerto: `python manage.py runserver 8080` |

---

**¡Que disfrutes!** 🚀
