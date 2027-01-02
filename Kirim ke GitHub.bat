@echo off
chcp 65001 >nul
title Kirim Vigilate ke GitHub
cd /d "%~dp0"
where git >nul 2>nul
if errorlevel 1 (
  echo Git belum terpasang. Unduh di https://git-scm.com lalu jalankan file ini lagi.
  pause
  exit /b 1
)
echo Menyimpan perubahan...
git add -A
git diff --cached --quiet
if errorlevel 1 git commit -q -m "Perbarui Vigilate"
echo Mengirim ke GitHub...
git push
if errorlevel 1 (
  echo.
  echo BELUM TERKIRIM. Foto atau salin tulisan di atas, lalu kirim ke Claude.
) else (
  echo.
  echo BERHASIL. Versi terbaru sudah ada di GitHub.
)
pause
