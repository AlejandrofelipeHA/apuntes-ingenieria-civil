@echo off
cd /d "%~dp0"
echo ============================================================
echo  Subiendo tu Biblioteca de Ingenieria Civil a GitHub...
echo  Repo: https://github.com/AlejandrofelipeHA/apuntes-ingenieria-civil
echo ============================================================
echo.
echo Asegurate de haber creado el repo publico "apuntes-ingenieria-civil" en https://github.com/new
echo.
git push -u origin main
echo.
echo Si termino sin errores, activa GitHub Pages en:
echo https://github.com/AlejandrofelipeHA/apuntes-ingenieria-civil/settings/pages
echo (Branch: main, Folder: / root -> Save)
echo.
echo Tu web quedara en: https://alejandrofelipeha.github.io/apuntes-ingenieria-civil/
pause
