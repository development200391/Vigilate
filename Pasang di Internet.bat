@echo off
chcp 65001 >nul
title Pasang Vigilate di Internet
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js belum terpasang. Unduh versi LTS di https://nodejs.org lalu jalankan file ini lagi.
  pause
  exit /b 1
)
node -e "const [a,b]=process.versions.node.split('.').map(Number);process.exit(a>22||(a===22&&b>=19)?0:1)"
if errorlevel 1 (
  echo Node.js di PC ini terlalu lama. Pasang versi LTS terbaru dari https://nodejs.org lalu jalankan file ini lagi.
  pause
  exit /b 1
)
echo Memasang Vigilate di Cloudflare. Gratis, tanpa kartu.
echo Pertama kali, browser akan terbuka: masuk ke Cloudflare lalu klik Allow.
echo.
call npx --yes wrangler@4 deploy
if errorlevel 1 (
  echo.
  echo BELUM TERPASANG. Foto atau salin tulisan di atas, lalu kirim ke Claude.
) else (
  echo.
  echo BERHASIL. Link gamenya adalah alamat berakhiran .workers.dev di atas.
)
pause
