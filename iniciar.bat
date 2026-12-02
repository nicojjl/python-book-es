@echo off
title Libro Interactivo de Python (Local)
echo Iniciando servidor local en http://localhost:8000 ...
start "" "http://localhost:8000"
where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server 8000
  exit /b 0
)
where py >nul 2>nul
if %errorlevel%==0 (
  py -m http.server 8000
  exit /b 0
)
where npx >nul 2>nul
if %errorlevel%==0 (
  npx --yes serve -l 8000 .
  exit /b 0
)
echo No se encontro Python ni Node.js instalado. Instala Python 3 desde https://www.python.org/downloads/
pause
