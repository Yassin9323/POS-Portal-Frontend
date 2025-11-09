@echo off
echo.
echo ====================================
echo   Building POS Portal for Production
echo ====================================
echo.
cd /d "%~dp0"
echo Installing dependencies...
call npm install
echo.
echo Building production bundle...
call npx ng build --configuration production
echo.
echo ====================================
echo Build complete! Check dist/ folder
echo ====================================
pause

