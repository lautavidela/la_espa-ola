@echo off
setlocal
cd /d "%~dp0" || exit /b 1
set "LA_ESPANOLA_PORT=5173"
set "url=http://127.0.0.1:%LA_ESPANOLA_PORT%/"

call :comprobar
if not errorlevel 1 goto abrir
start "La Espanola - servidor local" /min node.exe scripts\site.mjs serve
call :comprobar --retry 5 --retry-delay 1 --retry-connrefused
if not errorlevel 1 goto abrir

echo No se pudo iniciar el sitio. Verifica que tengas Node.js 22 o superior y que el puerto 5173 este libre.
pause
exit /b 1

:comprobar
curl.exe --silent --fail --max-time 3 %* "%url%" | findstr.exe /L /C:"assets/landing.js" >nul
exit /b %errorlevel%

:abrir
start "" "%url%"
