@echo off
chcp 950 >nul
cd /d "%~dp0"
title Camera Studio
if not exist node_modules (
  echo 第一次執行，安裝套件中，請稍等...
  call npm install --legacy-peer-deps
  if errorlevel 1 ( echo 安裝失敗 & pause & exit /b 1 )
)
echo 啟動中，瀏覽器會自動打開 http://localhost:3000
start "" /min cmd /c "timeout /t 4 >nul & start http://localhost:3000"
call npm run dev
pause
