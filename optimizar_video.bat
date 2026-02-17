@echo off
REM === Script de Compresión de Video CVO ===
REM Versión Ultra-Premium (Silenciado + Optimizado para Web)

echo [!] Comprobando si tienes FFmpeg...
ffmpeg -version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] No se ha encontrado 'ffmpeg'.
    echo Por favor, instala FFmpeg o descarga ffmpeg.exe y ponlo en esta carpeta.
    echo Puedes descargarlo aquí: https://ffmpeg.org/download.html
    echo O instálalo con winget: winget install Gyan.FFmpeg
    pause
    exit /b
)

echo.
echo [1/3] Detectando video original (99MB)...
if not exist "public\videos\hero-bg.mp4" (
    echo [ERROR] No encuentro 'public\videos\hero-bg.mp4'.
    pause
    exit /b
)

echo.
echo [2/3] Comprimiendo DRASTICAMENTE...
echo Objetivo: ~2-4MB | Calidad: Buena | Audio: Silenciado
echo Esto puede tardar unos segundos...

REM Explicación de flags:
REM -an: Eliminar audio (Audio Null) -> Ahorra mucho espacio.
REM -vcodec libx264: Codec estándar compatible con todos los navegadores.
REM -crf 28: Factor de calidad constante (23 es default, 28 es más comprimido pero decente).
REM -preset slow: Mejor compresión por tamaño.
REM -vf scale=1280:-2: Redimensionar a 720p (ancho 1280, alto auto-ajustado par). Suficiente para web.
ffmpeg -i "public\videos\hero-bg.mp4" -an -vcodec libx264 -crf 28 -preset slow -vf "scale=1280:-2" "public\videos\hero-bg-optimized.mp4"

echo.
echo [3/3] Reemplazando archivo original...
move /y "public\videos\hero-bg-optimized.mp4" "public\videos\hero-bg.mp4"

echo.
echo [EXITO] Video optimizado con éxito. Tu web ahora cargará volando.
pause
