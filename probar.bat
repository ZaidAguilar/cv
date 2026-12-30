@echo off
setlocal
rem Prueba el CV en tu compu. Doble clic, o desde cmd:
rem   probar.bat          modo desarrollo con recarga en http://localhost:5580/es/
rem   probar.bat final    build de produccion (como quedara publicado) en http://localhost:5581/es/
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Falta Node.js 22 o mas nuevo. Instalalo con: winget install OpenJS.NodeJS.LTS
  pause
  exit /b 1
)

if not exist node_modules (
  echo Instalando dependencias...
  call npm ci --no-fund --no-audit || goto :error
)

if /i "%~1"=="final" goto :final

start "" http://localhost:5580/es/
call npm run dev
goto :eof

:final
echo Corriendo pruebas y build...
call npm test || goto :error
call npm run build || goto :error
start "" http://localhost:5581/es/
call npm run preview
goto :eof

:error
echo Algo fallo. Revisa el mensaje de arriba.
pause
exit /b 1
