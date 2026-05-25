@echo off
REM ==========================================
REM Ejemplos de Pruebas API - Empleados RH
REM Para Windows PowerShell/CMD
REM ==========================================

setlocal enabledelayedexpansion

set API_URL=http://localhost:8000/api/empleados

echo.
echo 🚀 Ejemplos de Pruebas de la API de Empleados
echo =============================================
echo.

REM ============================================
REM 1. OBTENER TODOS LOS EMPLEADOS
REM ============================================
echo 1️⃣  OBTENER TODOS LOS EMPLEADOS
echo GET %API_URL%/
echo.
curl -X GET "%API_URL%/" -H "Content-Type: application/json"
echo.
echo.

REM ============================================
REM 2. CREAR NUEVO EMPLEADO - Juan Pérez
REM ============================================
echo 2️⃣  CREAR NUEVO EMPLEADO - Juan Pérez
echo POST %API_URL%/
echo.
curl -X POST "%API_URL%/" ^
  -H "Content-Type: application/json" ^
  -d "{\"nombre\":\"Juan Pérez\",\"departamento\":\"Ventas\",\"sueldo\":2500.50}"
echo.
echo.

REM ============================================
REM 3. CREAR NUEVO EMPLEADO - María García
REM ============================================
echo 3️⃣  CREAR NUEVO EMPLEADO - María García
echo POST %API_URL%/
echo.
curl -X POST "%API_URL%/" ^
  -H "Content-Type: application/json" ^
  -d "{\"nombre\":\"María García\",\"departamento\":\"IT\",\"sueldo\":3500.00}"
echo.
echo.

REM ============================================
REM 4. CREAR NUEVO EMPLEADO - Carlos López
REM ============================================
echo 4️⃣  CREAR NUEVO EMPLEADO - Carlos López
echo POST %API_URL%/
echo.
curl -X POST "%API_URL%/" ^
  -H "Content-Type: application/json" ^
  -d "{\"nombre\":\"Carlos López\",\"departamento\":\"Finanzas\",\"sueldo\":4000.75}"
echo.
echo.

REM ============================================
REM 5. OBTENER EMPLEADO POR ID
REM ============================================
echo 5️⃣  OBTENER EMPLEADO POR ID (ID: 1)
echo GET %API_URL%/1/
echo.
curl -X GET "%API_URL%/1/" -H "Content-Type: application/json"
echo.
echo.

REM ============================================
REM 6. ACTUALIZAR EMPLEADO (PUT)
REM ============================================
echo 6️⃣  ACTUALIZAR EMPLEADO (PUT - ID: 1)
echo PUT %API_URL%/1/
echo.
curl -X PUT "%API_URL%/1/" ^
  -H "Content-Type: application/json" ^
  -d "{\"nombre\":\"Juan Pérez García\",\"departamento\":\"Recursos Humanos\",\"sueldo\":3000.00}"
echo.
echo.

REM ============================================
REM 7. ACTUALIZAR PARCIALMENTE (PATCH)
REM ============================================
echo 7️⃣  ACTUALIZAR PARCIALMENTE (PATCH - ID: 2)
echo PATCH %API_URL%/2/
echo Solo actualizar el sueldo
echo.
curl -X PATCH "%API_URL%/2/" ^
  -H "Content-Type: application/json" ^
  -d "{\"sueldo\":4000.00}"
echo.
echo.

REM ============================================
REM 8. OBTENER TODOS DESPUÉS DE CAMBIOS
REM ============================================
echo 8️⃣  OBTENER TODOS LOS EMPLEADOS (VERIFICAR CAMBIOS)
echo GET %API_URL%/
echo.
curl -X GET "%API_URL%/" -H "Content-Type: application/json"
echo.
echo.

REM ============================================
REM 9. ELIMINAR EMPLEADO
REM ============================================
echo 9️⃣  ELIMINAR EMPLEADO (ID: 3)
echo DELETE %API_URL%/3/
echo.
curl -X DELETE "%API_URL%/3/" -H "Content-Type: application/json"
echo.
echo.

REM ============================================
REM 10. VERIFICAR ELIMINACIÓN
REM ============================================
echo 🔟 OBTENER TODOS (VERIFICAR ELIMINACIÓN)
echo GET %API_URL%/
echo.
curl -X GET "%API_URL%/" -H "Content-Type: application/json"
echo.
echo.

echo ✅ Pruebas completadas!
echo.

pause
