@echo off
title Push Portfolio to GitHub
color 0A

echo.
echo ============================================================
echo   CHINMAYEE H. — Push Portfolio to GitHub
echo   Repo: https://github.com/chinmayee2007/chinmayee.git
echo ============================================================
echo.

cd /d "%~dp0"

echo [1/4] Checking Git installation...
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed. Download from https://git-scm.com
    pause
    exit /b 1
)
echo       Git found.
echo.

echo [2/4] Verifying repository...
if not exist ".git" (
    echo ERROR: No git repository found in this folder.
    pause
    exit /b 1
)
echo       Repository OK.
echo.

echo [3/4] Staging any new or changed files...
git add -A
git status --short
echo.

echo [4/4] Ready to push to GitHub.
echo.
echo ============================================================
echo   AUTHENTICATION REQUIRED
echo ============================================================
echo.
echo   GitHub no longer accepts passwords.
echo   You need a Personal Access Token (PAT).
echo.
echo   HOW TO GET YOUR TOKEN (takes 2 minutes):
echo   1. Open this URL in your browser:
echo      https://github.com/settings/tokens/new
echo   2. Token name: portfolio-push
echo   3. Expiration: 90 days
echo   4. Check the box next to: repo (Full control)
echo   5. Click "Generate token"
echo   6. COPY the token (starts with ghp_...)
echo.
echo ============================================================
echo.

set /p "TOKEN=Paste your GitHub Personal Access Token here: "

if "%TOKEN%"=="" (
    echo ERROR: No token entered. Exiting.
    pause
    exit /b 1
)

echo.
echo Pushing to GitHub...
echo.

git push https://chinmayee2007:%TOKEN%@github.com/chinmayee2007/chinmayee.git main 2>&1

if errorlevel 1 (
    echo.
    echo ============================================================
    echo   PUSH FAILED
    echo ============================================================
    echo.
    echo   Possible reasons:
    echo   - Token is wrong or expired — generate a new one
    echo   - Repository does not exist yet — create it at:
    echo     https://github.com/new  (name it: chinmayee)
    echo   - No internet connection
    echo.
) else (
    echo.
    echo ============================================================
    echo   SUCCESS! Your portfolio is now on GitHub.
    echo ============================================================
    echo.
    echo   Repository: https://github.com/chinmayee2007/chinmayee
    echo.
    echo   TO ENABLE FREE LIVE HOSTING (GitHub Pages):
    echo   1. Go to: https://github.com/chinmayee2007/chinmayee/settings/pages
    echo   2. Source: Deploy from a branch
    echo   3. Branch: main   Folder: / (root)
    echo   4. Click Save
    echo   5. Wait 1-2 minutes
    echo   6. Your site will be live at:
    echo      https://chinmayee2007.github.io/chinmayee/
    echo.
)

echo.
pause
