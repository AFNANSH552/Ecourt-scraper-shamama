@echo off
echo ======================================
echo eCourts Scraper - Windows Setup
echo ======================================
echo.

REM Create project structure
echo Creating project structure...
mkdir ecourts-scraper\backend 2>nul
mkdir ecourts-scraper\frontend 2>nul

REM Setup Backend
echo.
echo Setting up Backend...
cd ecourts-scraper\backend

REM Create requirements.txt
(
echo Flask==3.0.0
echo Flask-CORS==4.0.0
echo requests==2.31.0
echo beautifulsoup4==4.12.2
echo lxml==4.9.3
echo reportlab==4.0.7
) > requirements.txt

echo    - Creating virtual environment...
python -m venv venv

echo    - Activating virtual environment...
call venv\Scripts\activate.bat

echo    - Installing dependencies...
pip install -r requirements.txt

echo.
echo Backend setup complete!
echo.

REM Return to main directory
cd ..\..

echo ======================================
echo Setup Complete!
echo ======================================
echo.
echo Next steps:
echo 1. Copy app.py to ecourts-scraper\backend\
echo 2. Copy App.jsx to ecourts-scraper\frontend\src\
echo.
echo To start Backend:
echo    cd ecourts-scraper\backend
echo    venv\Scripts\activate
echo    python app.py
echo.
echo To setup Frontend (in new terminal):
echo    cd ecourts-scraper\frontend
echo    npm install
echo    npm run dev
echo.
echo ======================================

pause
```

---

## 1️⃣3️⃣ .gitignore
```
# Python
venv/
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
env/
build/
develop-eggs/
dist/
downloads/
eggs/
.eggs/
lib/
lib64/
parts/
sdist/
var/
wheels/
*.egg-info/
.installed.cfg
*.egg

# Node
node_modules/
dist/
dist-ssr/
*.local

# IDEs
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Environment
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*