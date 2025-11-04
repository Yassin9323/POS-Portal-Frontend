Write-Host ""
Write-Host "====================================" -ForegroundColor Cyan
Write-Host "  Starting POS Portal Angular App" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

Set-Location $PSScriptRoot

Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

Write-Host ""
Write-Host "Starting development server..." -ForegroundColor Yellow
Write-Host ""
Write-Host "App will open at: http://localhost:4200" -ForegroundColor Green
Write-Host ""

npx ng serve --open

