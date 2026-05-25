# ✅ CHECKLIST DE VERIFICACIÓN

## 🔧 Antes de Empezar

- [ ] Python 3.8+ instalado (`python --version`)
- [ ] Node.js instalado (`node --version`)
- [ ] pnpm instalado (`pnpm --version`)
- [ ] Git instalado (opcional, `git --version`)
- [ ] SQL Server o base de datos configurada

---

## 📦 Instalación Backend

- [ ] Carpeta del proyecto abierta: `c:\Users\Admin\Desktop\Programacion\rh_django`
- [ ] Entorno virtual creado: `.venv`
- [ ] Entorno virtual activado
- [ ] Dependencias instaladas: `pip install -r requirements.txt`
- [ ] Migraciones ejecutadas: `python manage.py migrate`
- [ ] No hay errores en `python manage.py check`

---

## 🎨 Instalación Frontend

- [ ] Navegar a carpeta frontend: `cd frontend`
- [ ] Dependencias instaladas: `pnpm install`
- [ ] Archivos nuevos presentes:
  - [ ] `src/App.jsx` (mejorado)
  - [ ] `src/index.css` (nuevo estilo)
  - [ ] `index.html` (actualizado)

---

## 🚀 Ejecutar Aplicación

### Terminal 1: Backend

```bash
cd c:\Users\Admin\Desktop\Programacion\rh_django
.venv\Scripts\activate
python manage.py runserver
```

- [ ] Django corriendo en `http://localhost:8000`
- [ ] No hay errores al iniciar
- [ ] Admin panel accesible: `http://localhost:8000/admin/`

### Terminal 2: Frontend

```bash
cd c:\Users\Admin\Desktop\Programacion\rh_django\frontend
pnpm dev
```

- [ ] Vite corriendo en `http://localhost:5173`
- [ ] No hay errores de compilación
- [ ] Los archivos se recargan al guardar

---

## 🌐 Verificar en Navegador

Abre http://localhost:5173 y verifica:

### Interfaz Visual

- [ ] Página carga sin errores
- [ ] Se ve el encabezado "👥 Gestión de Empleados"
- [ ] Hay 3 tarjetas de estadísticas
- [ ] Botón "➕ Crear Nuevo Empleado" visible
- [ ] Tabla de empleados se muestra (aunque esté vacía)
- [ ] Estilos CSS se ven correctamente

### Crear Empleado

- [ ] Haz clic en "➕ Crear Nuevo Empleado"
- [ ] Se abre un modal
- [ ] Hay 3 campos: Nombre, Departamento, Sueldo
- [ ] Rellena los datos
- [ ] Haz clic en "✓ Guardar"
- [ ] Ves alerta verde de éxito
- [ ] El empleado aparece en la tabla
- [ ] Las estadísticas se actualizan

### Editar Empleado

- [ ] Haz clic en "✏️ Editar" en cualquier fila
- [ ] Se abre el modal con los datos
- [ ] Modifica algún campo
- [ ] Haz clic en "✓ Actualizar"
- [ ] Ves alerta verde de éxito
- [ ] Los cambios aparecen en la tabla

### Eliminar Empleado

- [ ] Haz clic en "🗑️ Eliminar"
- [ ] Se abre modal de confirmación
- [ ] Lee la advertencia
- [ ] Haz clic en "🗑️ Eliminar" de nuevo
- [ ] Ves alerta verde "Empleado eliminado"
- [ ] El empleado desaparece de la tabla

---

## 🔗 Probar API con cURL

En PowerShell o CMD:

```powershell
# Listar todos
curl http://localhost:8000/api/empleados/

# Crear
curl -X POST http://localhost:8000/api/empleados/ `
  -H "Content-Type: application/json" `
  -d '{"nombre":"Test","departamento":"Test","sueldo":1000}'

# Obtener uno
curl http://localhost:8000/api/empleados/1/

# Actualizar
curl -X PUT http://localhost:8000/api/empleados/1/ `
  -H "Content-Type: application/json" `
  -d '{"nombre":"Test2","departamento":"Test2","sueldo":2000}'

# Eliminar
curl -X DELETE http://localhost:8000/api/empleados/1/
```

- [ ] GET devuelve 200
- [ ] POST devuelve 201
- [ ] PUT devuelve 200
- [ ] DELETE devuelve 204
- [ ] Los datos se guardan en BD

---

## 📮 Probar con Postman

- [ ] Postman instalado
- [ ] Colección importada: `postman_collection.json`
- [ ] Ves todas las peticiones en el panel izquierdo

### Pruebas Básicas

- [ ] GET /api/empleados/ → Status 200
- [ ] POST /api/empleados/ → Status 201
- [ ] GET /api/empleados/1/ → Status 200
- [ ] PUT /api/empleados/1/ → Status 200
- [ ] PATCH /api/empleados/1/ → Status 200
- [ ] DELETE /api/empleados/1/ → Status 204

---

## 📁 Archivos Nuevos

Verifica que estos archivos existen:

Backend:
- [ ] `postman_collection.json`
- [ ] `test_api.bat`
- [ ] `test_api.sh`
- [ ] `README_COMPLETO.md`
- [ ] `GUIA_RAPIDA.md`
- [ ] `CAMBIOS_RESUMEN.md`
- [ ] `POSTMAN_GUIA.md`
- [ ] `VERIFICACION_CHECKLIST.md` (este archivo)

Frontend:
- [ ] `src/App.jsx` (con CRUD completo)
- [ ] `src/index.css` (estilos modernos)
- [ ] `index.html` (actualizado)

---

## 🎨 Verificar Estilos

En el navegador, abre las Developer Tools (F12) y verifica:

- [ ] No hay errores rojos en la consola
- [ ] Los estilos CSS cargan correctamente
- [ ] No hay 404 en los recursos
- [ ] Las fuentes se cargan de Google Fonts
- [ ] Los colores son degradados púrpura/azul

---

## 📊 Base de Datos

Verifica que la BD funciona:

```bash
python manage.py dbshell
```

O en Django Shell:

```bash
python manage.py shell
from empleados.models import Empleado
print(Empleado.objects.all())
```

- [ ] La BD está conectada
- [ ] Puedes crear empleados
- [ ] Los datos persisten
- [ ] Puedes eliminar empleados

---

## 🔐 Validaciones

Prueba cada validación:

### En Frontend:

- [ ] No permite nombre vacío
- [ ] No permite departamento vacío
- [ ] No permite sueldo ≤ 0
- [ ] Muestra mensaje de error
- [ ] El error desaparece en 4 segundos

### En Backend:

Intenta con cURL sin un campo:

```bash
curl -X POST http://localhost:8000/api/empleados/ `
  -H "Content-Type: application/json" `
  -d '{"nombre":"Test"}'
```

- [ ] Devuelve 400 Bad Request
- [ ] Mensaje de error en respuesta

---

## 📱 Responsividad

Abre DevTools (F12) y prueba con:

- [ ] Desktop (1920x1080) - Se ve bien
- [ ] Tablet (768x1024) - Se adapta
- [ ] Móvil (375x667) - Se ajusta
- [ ] Botones son clickeables en móvil
- [ ] Tabla es scrolleable en móvil

---

## ⚡ Performance

- [ ] La página carga en < 2 segundos
- [ ] Las acciones responden al instante
- [ ] No hay lag o retrasos
- [ ] Las transiciones son suaves
- [ ] No hay warnings en la consola

---

## 🔄 Flujos Completos

### Flujo 1: Crear y Listar

1. [ ] Abre la app
2. [ ] Hace clic en "Crear"
3. [ ] Llena el formulario
4. [ ] Guarda
5. [ ] Ve el nuevo empleado en la tabla
6. [ ] Estadísticas se actualizan

### Flujo 2: Editar

1. [ ] Hace clic en "Editar"
2. [ ] Modal se abre con datos
3. [ ] Modifica un campo
4. [ ] Guarda
5. [ ] Los cambios aparecen en la tabla

### Flujo 3: Eliminar

1. [ ] Hace clic en "Eliminar"
2. [ ] Modal de confirmación aparece
3. [ ] Confirma
4. [ ] El registro desaparece
5. [ ] Estadísticas se actualizan

### Flujo 4: Usar Postman

1. [ ] Importa colección
2. [ ] Ejecuta GET
3. [ ] Ejecuta POST con datos
4. [ ] Ejecuta GET para verificar
5. [ ] Ejecuta PUT para actualizar
6. [ ] Ejecuta DELETE para eliminar

---

## 🐛 Solucionar Problemas

Si algo no funciona, verifica:

### Puerto en Uso

```bash
# Cambiar puerto Django
python manage.py runserver 8080

# Actualizar en App.jsx
const API_BASE = 'http://localhost:8080/api/empleados/';
```

- [ ] Probado con puerto alternativo
- [ ] Funciona correctamente

### CORS Error

Verifica en `settings.py`:

```python
CORS_ALLOWED_ORIGINS = [
    'http://localhost:4200',
    'http://localhost:5173',
]
```

- [ ] El frontend está en la lista
- [ ] El puerto es correcto

### Base de Datos

```bash
python manage.py migrate
python manage.py check
```

- [ ] No hay errores de migraciones
- [ ] La BD está sincronizada

### Limpiar Caché

- [ ] Vacía el caché del navegador (Ctrl+Shift+Del)
- [ ] Recarga la página (Ctrl+R)
- [ ] Abre en navegador privado

---

## ✨ Características Verificadas

- [ ] ✅ Crear empleados
- [ ] ✅ Leer/Listar empleados
- [ ] ✅ Actualizar empleados
- [ ] ✅ Eliminar empleados
- [ ] ✅ Validaciones
- [ ] ✅ Alertas visuales
- [ ] ✅ Estadísticas
- [ ] ✅ Modales
- [ ] ✅ Diseño responsivo
- [ ] ✅ API REST funcional
- [ ] ✅ Postman importable
- [ ] ✅ Documentación completa

---

## 📝 Notas Finales

- [ ] Todo está funcionando
- [ ] No hay errores en consola
- [ ] La aplicación es usable
- [ ] El código está limpio
- [ ] La documentación es clara

---

## 🎉 ¡Éxito!

Si todas las casillas están marcadas, ¡tu sistema está listo para usar!

Fecha de verificación: ______________________

Persona que verificó: _______________________

Observaciones:
_____________________________________________
_____________________________________________
_____________________________________________

---

**Próximo paso**: ¡Empieza a usar la aplicación! 🚀
