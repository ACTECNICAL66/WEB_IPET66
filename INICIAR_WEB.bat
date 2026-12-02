@echo off
setlocal
cd /d "%~dp0"
title IPET 66 - Inicio de la web

echo ==================================================
echo    IPET 66 - Sitio institucional
echo ==================================================
echo.

where node >nul 2>&1
if errorlevel 1 goto instalar_node
where npm >nul 2>&1
if errorlevel 1 goto instalar_node
node -e "const v=process.versions.node.split('.').map(Number);process.exit(v[0]>20 || (v[0]===20 && v[1]>=9) ? 0 : 1)" >nul 2>&1
if errorlevel 1 goto version_node

powershell.exe -NoProfile -Command "$c=New-Object System.Net.Sockets.TcpClient; try { $a=$c.BeginConnect('127.0.0.1',32166,$null,$null); if ($a.AsyncWaitHandle.WaitOne(400) -and $c.Connected) { exit 1 } else { exit 0 } } catch { exit 0 } finally { $c.Close() }"
if errorlevel 1 goto puerto_ocupado

if exist "node_modules\next\package.json" goto compilar
echo Instalando dependencias. La primera vez necesita conexion a Internet.
echo Esto puede tardar algunos minutos.
call npm ci
if errorlevel 1 goto error_instalacion

:compilar
echo.
echo Preparando la version de produccion. Por favor espere...
if exist ".next" rmdir /s /q ".next"
if exist ".next" goto error_limpieza
call npm run build
if errorlevel 1 goto error_compilacion

echo.
echo Iniciando el servidor local...
start "Servidor local - IPET 66" cmd /k "npm run start -- -H 127.0.0.1 -p 32166"
powershell.exe -NoProfile -Command "$url='http://127.0.0.1:32166/'; for ($i=0; $i -lt 90; $i++) { try { $r=Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 3; if ($r.StatusCode -eq 200) { exit 0 } } catch {} ; Start-Sleep -Seconds 1 }; exit 1"
if errorlevel 1 goto error_servidor

echo Abriendo la web en el navegador...
start "" "http://127.0.0.1:32166/"
echo.
echo La web esta abierta. Mantenga abierta la ventana del servidor.
echo Para detenerla, cierre la ventana "Servidor local - IPET 66".
pause
exit /b 0

:instalar_node
echo No se encontro Node.js y npm. Instale Node.js LTS desde https://nodejs.org/
echo Luego cierre esta ventana y vuelva a ejecutar INICIAR_WEB.bat.
pause
exit /b 1

:version_node
echo Se necesita Node.js 20.9 o superior. Se recomienda Node.js LTS 22.
echo Actualice Node.js desde https://nodejs.org/ y vuelva a intentar.
pause
exit /b 1

:puerto_ocupado
echo El puerto 32166 ya esta en uso. Cierre el servidor anterior u otra aplicacion que lo use y vuelva a intentar.
pause
exit /b 1

:error_instalacion
echo No se pudieron instalar las dependencias. Verifique Internet y vuelva a ejecutar el archivo.
pause
exit /b 1

:error_limpieza
echo No se pudo limpiar la compilacion anterior. Cierre otros servidores de este proyecto y vuelva a intentar.
pause
exit /b 1

:error_compilacion
echo No se pudo preparar la web. Revise el mensaje de error que aparece arriba.
pause
exit /b 1

:error_servidor
echo El servidor no respondio a tiempo. Revise la ventana "Servidor local - IPET 66".
echo No se abrio el navegador porque no se pudo verificar que la web estuviera lista.
pause
exit /b 1
