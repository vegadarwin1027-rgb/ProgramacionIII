# 📮 GUÍA - Importar Colección de Postman

## 🚀 Pasos para Importar

### Paso 1: Abre Postman

Descarga e instala Postman desde: https://www.postman.com/downloads/

### Paso 2: Haz clic en "Import"

En la interfaz principal de Postman, en la parte superior izquierda, haz clic en el botón **"Import"** (o ve a File → Import)

### Paso 3: Selecciona el archivo

Tienes 2 opciones:

**Opción A: Arrastra y suelta**
- Arrastra el archivo `postman_collection.json` directamente a Postman

**Opción B: Buscar archivo**
- Haz clic en "Upload Files"
- Navega a: `c:\Users\Admin\Desktop\Programacion\rh_django\`
- Selecciona `postman_collection.json`
- Haz clic en "Open"

### Paso 4: Confirma la importación

Haz clic en el botón **"Import"** de la ventana de diálogo

### ✅ ¡Listo!

Ahora deberías ver en el panel izquierdo:
- **RH Django - Gestión de Empleados** (colección principal)
  - Empleados
    - Listar todos los empleados
    - Crear nuevo empleado
    - Obtener empleado por ID
    - Actualizar empleado
    - Actualizar parcialmente empleado (PATCH)
    - Eliminar empleado
  - Ejemplos de Datos
    - Crear - Ejemplo 1
    - Crear - Ejemplo 2
    - Crear - Ejemplo 3

---

## 📋 Cómo Usar la Colección

### 1. Selecciona una Petición

Haz clic en cualquiera de las peticiones del panel izquierdo

### 2. Verifica los Detalles

En el panel central verás:
- **Método HTTP**: GET, POST, PUT, PATCH, DELETE
- **URL**: http://localhost:8000/api/empleados/
- **Headers**: Content-Type: application/json
- **Body**: Los datos para enviar (si corresponde)

### 3. Ejecuta la Petición

Haz clic en el botón azul **"Send"**

### 4. Ver la Respuesta

En el panel inferior verás:
- **Status**: Código HTTP (200, 201, 404, etc.)
- **Body**: Respuesta JSON
- **Headers**: Información de la respuesta
- **Time**: Tiempo de respuesta

---

## 💡 Ejemplos de Uso

### Ejemplo 1: Crear un Empleado

1. Selecciona "Crear nuevo empleado"
2. En el Body, modifica los valores:
   ```json
   {
     "nombre": "Tu nombre",
     "departamento": "Tu departamento",
     "sueldo": 2500
   }
   ```
3. Haz clic en **Send**
4. Verifica que recibas Status 201 (Created)

### Ejemplo 2: Obtener Empleado por ID

1. Selecciona "Obtener empleado por ID"
2. En la URL, reemplaza el `1` por el ID que deseas:
   - Original: `http://localhost:8000/api/empleados/1/`
   - Cambiar a: `http://localhost:8000/api/empleados/3/`
3. Haz clic en **Send**
4. Verifica Status 200 y los datos del empleado

### Ejemplo 3: Actualizar Empleado

1. Selecciona "Actualizar empleado"
2. Cambia la URL al ID correcto
3. Modifica el Body con los nuevos datos
4. Haz clic en **Send**
5. Verifica Status 200

### Ejemplo 4: Eliminar Empleado

1. Selecciona "Eliminar empleado"
2. Cambia la URL al ID correcto
3. Haz clic en **Send**
4. Verifica Status 204 (No Content) - sin respuesta es normal

---

## 🔧 Modificar URLs en Postman

### Cambiar el ID en la URL

**Ubicación**: Arriba en la barra de direcciones

```
http://localhost:8000/api/empleados/1/
                                      ↑
                                   Cambia este número
```

Ejemplos:
- `/1/` → Empleado con ID 1
- `/2/` → Empleado con ID 2
- `/5/` → Empleado con ID 5

### Cambiar el Puerto

Si Django corre en otro puerto (ej: 8080):

Reemplaza en todas las URLs:
- Original: `http://localhost:8000/`
- Nuevo: `http://localhost:8080/`

---

## ✔️ Códigos de Estado HTTP

| Código | Significado | Acción |
|--------|------------|--------|
| **200** | OK | Petición exitosa |
| **201** | Created | Recurso creado exitosamente |
| **204** | No Content | Eliminado exitosamente |
| **400** | Bad Request | Error en los datos enviados |
| **404** | Not Found | Recurso no encontrado |
| **500** | Server Error | Error en el servidor |

---

## 🧪 Plan de Pruebas Recomendado

### Orden sugerido:

1. ✅ **Listar todos** (GET) - Ver lista inicial
2. ✅ **Crear nuevo** (POST) - Agregar empleados
3. ✅ **Crear más** (POST) - 2-3 empleados adicionales
4. ✅ **Obtener por ID** (GET) - Verificar datos específicos
5. ✅ **Actualizar** (PUT) - Cambiar datos completos
6. ✅ **Actualizar parcial** (PATCH) - Cambiar solo un campo
7. ✅ **Listar todos** (GET) - Verificar cambios
8. ✅ **Eliminar** (DELETE) - Borrar un empleado
9. ✅ **Listar todos** (GET) - Confirmar eliminación

---

## 💾 Guardar Respuestas

Postman guarda automáticamente tus peticiones. Para guardar específicamente una respuesta:

1. Haz clic en **"Save Response"** (botón rojo)
2. Dale un nombre
3. Selecciona carpeta
4. Haz clic en **"Save"**

---

## 🔍 Consejos Útiles

### Usar Variables

Si cambias el puerto constantemente, usa variables:

1. En la colección, haz clic en **Variables**
2. Crea: `base_url` = `http://localhost:8000`
3. Luego en las URLs usa: `{{base_url}}/api/empleados/`

### Copiar cURL

Postman puede generar comandos cURL:

1. En una petición, haz clic en **Code** (arriba a la derecha)
2. Selecciona **cURL**
3. Copia el código
4. Úsalo en tu terminal

### Tests Automáticos

Postman permite crear tests:

1. En una petición, ve a **Tests**
2. Escribe código para validar respuestas
3. Se ejecutarán después de cada envío

---

## ❌ Problemas Comunes

### Error: "Could not connect"

```
Solución: Verifica que Django esté corriendo:
python manage.py runserver
```

### Error: "404 Not Found"

```
Solución: Verifica:
1. La URL es correcta
2. El ID existe
3. El empleado no fue eliminado
```

### Error: "400 Bad Request"

```
Solución: Verifica el JSON en el Body:
- Comillas dobles (")
- Tipos de datos correctos (números sin comillas)
- Todos los campos requeridos
```

---

## 📚 Recursos Adicionales

- Documentación de Postman: https://learning.postman.com/
- Probar APIs REST: https://www.postman.com/api-testing/
- Colecciones públicas: https://www.postman.com/explore

---

## 🎬 Video Tutorial (si lo necesitas)

Busca en YouTube: "Cómo importar colección Postman"

---

**¡Ahora estás listo para probar la API!** 🎉

¿Tienes dudas? Revisa la sección de Troubleshooting arriba.
