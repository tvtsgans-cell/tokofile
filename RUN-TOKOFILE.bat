@echo off
setlocal
cd /d "%~dp0"

echo ==========================================
echo       TOKOFILE - Local Development
echo ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js tidak ditemukan.
  echo Install Node.js 22 LTS atau lebih baru, lalu jalankan file ini lagi.
  echo https://nodejs.org/
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERROR] npm tidak ditemukan.
  pause
  exit /b 1
)

if not exist node_modules (
  echo [1/2] Installing dependencies...
  call npm install
  if errorlevel 1 (
    echo.
    echo [ERROR] npm install gagal. Periksa koneksi internet lalu coba lagi.
    pause
    exit /b 1
  )
) else (
  echo [1/2] Dependencies already installed.
)

echo [2/2] Starting TOKOFILE on http://localhost:3000
start "TOKOFILE Dev Server" cmd /k "cd /d \"%~dp0\" && npm run dev"
timeout /t 4 /nobreak >nul
start "" http://localhost:3000
exit /b 0
