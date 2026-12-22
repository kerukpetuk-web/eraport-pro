@echo off
cd /d "%~dp0"
echo Memasang dependensi (memerlukan koneksi internet pada proses build)...
call npm install
if errorlevel 1 goto error
echo Membuat aplikasi Windows EXE...
call npm run build:win
if errorlevel 1 goto error
echo.
echo SELESAI. Buka folder dist\ERaportMDT-win32-x64 dan jalankan ERaportMDT.exe
pause
exit /b 0
:error
echo GAGAL. Pastikan Node.js dan npm sudah tersedia dan koneksi internet aktif.
pause
exit /b 1
