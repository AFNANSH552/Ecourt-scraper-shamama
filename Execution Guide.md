# 🚀 Complete Step-by-Step Execution Guide

Follow these steps **exactly** to get your eCourts scraper up and running.

---

## ⚙️ Prerequisites Check

Before starting, verify you have:

```bash
# Check Python (need 3.8+)
python --version
# or
python3 --version

# Check Node.js (need 16+)
node --version

# Check npm
npm --version

# Check pip
pip --version
```

If any are missing, install them first.

---

## 📦 Part 1: Backend Setup (15 minutes)

### Step 1.1: Create Project Directory

```bash
# Create main project folder
mkdir ecourts-scraper
cd ecourts-scraper

# Create backend folder
mkdir backend
cd backend
```

### Step 1.2: Create Backend Files

**Create `requirements.txt`:**

```bash
# Linux/Mac
cat > requirements.txt << 'EOF'
Flask==3.0.0
Flask-CORS==4.0.0
requests==2.31.0
beautifulsoup4==4.12.2
lxml==4.9.3
reportlab==4.0.7
EOF

# Windows (use text editor or PowerShell)
# Create file manually with the content above
```

**Create `app.py`:**

* Copy the entire backend code from the "eCourts Scraper Backend (app.py)" artifact
* Save it as `app.py` in the `backend` folder

### Step 1.3: Set Up Virtual Environment

```bash
# Create virtual environment
python -m venv venv
# or if above doesn't work:
python3 -m venv venv

# Activate it
# For Linux/Mac:
source venv/bin/activate

# For Windows Command Prompt:
venv\Scripts\activate.bat

# For Windows PowerShell:
venv\Scripts\Activate.ps1
```

**Note:** Your terminal should now show `(venv)` at the beginning.

### Step 1.4: Install Dependencies

```bash
# With virtual environment activated:
pip install -r requirements.txt

# Wait for installation to complete (may take 2-3 minutes)
```

### Step 1.5: Test Backend

```bash
# Start the Flask server
python app.py

# You should see:
# * Running on http://127.0.0.1:5000
# * Press CTRL+C to quit
```

**✅ Leave this terminal running!**

Open a new terminal to test:

```bash
# Test if backend is working
curl http://localhost:5000/api/states

# Should return JSON with states
```

---

## 🎨 Part 2: Frontend Setup (15 minutes)

### Step 2.1: Create Frontend with Vite

**Open a NEW terminal** (keep backend running in the first one)

```bash
# Go to project root
cd ecourts-scraper

# Create React app with Vite
npm create vite@latest frontend -- --template react

# Navigate to frontend
cd frontend
```

### Step 2.2: Install Dependencies

```bash
# Install base dependencies
npm install

# Install Lucide React (for icons)
npm install lucide-react

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p
```

### Step 2.3: Configure Tailwind CSS

**Edit `tailwind.config.js`:**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**Edit `src/index.css`:**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Step 2.4: Create Main Component

**Replace `src/App.jsx` with:**

* Copy the entire React component from the "eCourts Scraper - Modern UI" artifact
* Save it as `src/App.jsx`

**Update `src/main.jsx`:**

```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### Step 2.5: Start Frontend

```bash
# In the frontend directory:
npm run dev

# You should see:
# VITE v4.x.x  ready in xxx ms
# ➜  Local:   http://localhost:5173/
```

**✅ Keep this terminal running too!**

---

## 🎉 Part 3: Using the Application

### Step 3.1: Open the Application

1. Open your browser
2. Go to: `http://localhost:5173`
3. You should see the eCourts Scraper UI

### Step 3.2: Fetch Cause List (Single Court)

**Follow these steps in order:**

1. **Select State**
   * Click the "State" dropdown
   * Choose any state (e.g., "Maharashtra")
   * Wait for districts to load
2. **Select District**
   * Click the "District" dropdown
   * Choose any district (e.g., "Aurangabad")
   * Wait for court complexes to load
3. **Select Court Complex**
   * Click the "Court Complex" dropdown
   * Choose a complex
   * Wait for courts to load
4. **Select Court**
   * Click the "Court" dropdown
   * Choose a specific court
5. **Select Date**
   * Click the date picker
   * Choose today's date or any recent date
6. **Fetch Results**
   * Click "Fetch Cause List" button
   * Wait for results (may take 5-10 seconds)
   * View the cause list table
7. **Download PDF**
   * Click "Download PDF" button
   * PDF will download automatically

### Step 3.3: Fetch All Courts in Complex

1. **Switch Mode**
   * Click "All Courts in Complex" button at the top
2. **Select State, District, Complex** (same as above)
   * Note: You don't need to select individual court
3. **Select Date**
4. **Fetch Results**
   * Click "Fetch Cause List"
   * This will fetch cause lists for ALL courts
   * Results will be grouped by court
5. **Download PDFs**
   * Each court will have its own "Download PDF" button
   * Click to download individual PDFs

---

## 🔍 Part 4: Verification & Testing

### Test Checklist

Run through this checklist to ensure everything works:

* [ ] Backend running on port 5000
* [ ] Frontend running on port 5173
* [ ] States dropdown populates automatically
* [ ] Selecting state loads districts
* [ ] Selecting district loads complexes
* [ ] Selecting complex loads courts
* [ ] Date picker is functional
* [ ] "Fetch Cause List" shows results
* [ ] Results display in table format
* [ ] "Download PDF" button works
* [ ] PDF opens and shows data
* [ ] No errors in browser console
* [ ] No errors in backend terminal

---

## 🛑 Stopping the Application

### Stop Frontend

In the frontend terminal:

```bash
Press: Ctrl + C
Confirm: Y
```

### Stop Backend

In the backend terminal:

```bash
Press: Ctrl + C
```

### Deactivate Virtual Environment

```bash
deactivate
```

---

## 🔄 Restarting the Application

### Start Backend

```bash
cd ecourts-scraper/backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python app.py
```

### Start Frontend

```bash
cd ecourts-scraper/frontend
npm run dev
```

---

## 📱 Quick Command Reference

### Backend Commands

```bash
# Activate venv
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate     # Windows

# Start server
python app.py

# Install new package
pip install package-name

# Update requirements
pip freeze > requirements.txt
```

### Frontend Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install new package
npm install package-name
```

---

## 🎯 What to Do If Something Goes Wrong

### Backend Not Starting

1. Check Python version: `python --version`
2. Check if port 5000 is free
3. Check if all packages installed: `pip list`
4. Look at error message in terminal

### Frontend Not Loading

1. Check if npm installed: `npm --version`
2. Delete `node_modules` and run `npm install` again
3. Check browser console for errors
4. Try different browser

### No Data Showing

1. Check Network tab in browser DevTools
2. Verify backend is running
3. Test backend endpoints with curl
4. Check eCourts website is accessible

### CORS Errors

1. Verify Flask-CORS is installed
2. Restart backend server
3. Check CORS(app) is in app.py

---

## 📊 Expected Behavior

### First Load

* States dropdown populates with ~35 states
* Other dropdowns are empty/disabled
* Takes 2-3 seconds to load states

### After Selecting State

* Districts dropdown populates (10-50 districts)
* Takes 1-2 seconds

### After Selecting District

* Court Complexes populate (1-10 complexes)
* Takes 1-2 seconds

### After Selecting Complex

* Courts populate (1-20 courts)
* Takes 1-2 seconds

### After Clicking Fetch

* Loading spinner shows
* Takes 5-15 seconds depending on data
* Table populates with cases
* PDF download button appears

---

## 🎓 Understanding the Code

### Backend (app.py)

* **Flask Routes:** Handle HTTP requests from frontend
* **Requests Session:** Makes HTTP calls to eCourts
* **BeautifulSoup:** Parses HTML from eCourts
* **ReportLab:** Generates PDF files

### Frontend (App.jsx)

* **React State:** Manages dropdowns and selections
* **useEffect:** Auto-loads data when selections change
* **Fetch API:** Makes HTTP calls to backend
* **Tailwind CSS:** Styles the UI

---

## 💡 Pro Tips

1. **Keep Both Terminals Visible:** Use split screen or tabs
2. **Watch for Errors:** Check both terminals for error messages
3. **Use Browser DevTools:** F12 to see network requests
4. **Test with Recent Dates:** More likely to have cases
5. **Try Different Courts:** Some courts are busier than others
6. **Save Your Work:** Commit to Git regularly

---

## ✅ Success Indicators

You'll know everything is working when:

* ✅ No red errors in any terminal
* ✅ Dropdowns populate when you make selections
* ✅ Cause list table shows data
* ✅ PDF downloads successfully
* ✅ PDF opens and is readable

---

**Congratulations!** 🎉 If you've reached this point, your eCourts scraper is fully functional!
