@echo off
echo ========================================
echo DialEdge - Push to GitHub
echo ========================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed or not in PATH.
    echo Please install Git from: https://git-scm.com/download/win
    echo After installation, restart your terminal and run this script again.
    pause
    exit /b 1
)

echo Git is installed. Proceeding...
echo.

REM Initialize git if not already initialized
if not exist .git (
    echo Initializing Git repository...
    git init
    echo.
)

REM Add all files
echo Adding files to Git...
git add .
echo.

REM Check if there are changes to commit
git diff --cached --quiet
if errorlevel 1 (
    echo Creating initial commit...
    git commit -m "Initial commit: DialEdge Telecom website"
    echo.
) else (
    echo No changes to commit.
    echo.
)

REM Add remote if not exists
git remote get-url origin >nul 2>&1
if errorlevel 1 (
    echo Adding remote repository...
    git remote add origin https://github.com/talha-ops/dialedge-website.git
    echo.
)

REM Set branch to main
echo Setting branch to main...
git branch -M main
echo.

REM Push to GitHub
echo Pushing to GitHub...
echo Note: You may be prompted for your GitHub credentials.
echo.
git push -u origin main

if errorlevel 1 (
    echo.
    echo ERROR: Failed to push to GitHub.
    echo.
    echo Possible solutions:
    echo 1. Make sure you have access to the repository
    echo 2. Use a Personal Access Token instead of password
    echo 3. Set up SSH keys for authentication
    echo.
    echo For Personal Access Token:
    echo - Go to GitHub Settings ^> Developer settings ^> Personal access tokens
    echo - Generate a new token with 'repo' permissions
    echo - Use the token as your password when prompted
    echo.
) else (
    echo.
    echo SUCCESS: Code pushed to GitHub!
    echo Repository: https://github.com/talha-ops/dialedge-website
    echo.
)

pause

