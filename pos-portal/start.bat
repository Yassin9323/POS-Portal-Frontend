@echo off
echo.
echo ====================================
echo   Starting POS Portal Angular App
echo ====================================
echo.
cd /d "%~dp0"
echo.
echo Starting development server...
echo App will open at: http://localhost:4200
echo.
call npx ng serve --open
