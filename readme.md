# eCourts India Scraper--- By Syeda Shamama Afeef 

A modern, real-time web scraper for fetching cause lists from Indian eCourts with a beautiful React UI.

## Features

- Real-time data fetching (no hardcoded data)
- Dynamic dropdowns for State → District → Court Complex → Court
- Single court cause list download
- Bulk download for all courts in a complex
- PDF generation for cause lists
- Modern, responsive UI with Tailwind CSS
- Date selection for any date
- Error handling and loading states

## Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

## Quick Start

### Backend Setup

```bash
# Navigate to backend folder
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run server
python app.py
```

The backend will start on `http://localhost:5000`

### Frontend Setup

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will start on `http://localhost:5173`

## Usage

1. Open `http://localhost:5173` in your browser
2. Select **State** from the dropdown
3. Select **District** (loads automatically after state selection)
4. Select **Court Complex** (loads automatically after district selection)
5. Select **Court** (for single court mode)
6. Choose a **Date**
7. Click **Fetch Cause List**
8. Download PDF if needed

### Bulk Download Mode

1. Switch to "All Courts in Complex" mode
2. Select State, District, and Court Complex
3. Select Date
4. Click Fetch - this will get cause lists for ALL courts
5. Download individual PDFs for each court

## Configuration

### Change Backend Port

In `app.py`:

```python
app.run(debug=True, port=5000)  # Change 5000 to desired port
```

In `frontend/src/App.jsx`:

```javascript
const API_BASE = 'http://localhost:5000/api';  # Update port here
```

## API Endpoints

| Endpoint                       | Method | Description                  |
| ------------------------------ | ------ | ---------------------------- |
| `/api/states`                | GET    | Fetch all states             |
| `/api/districts`             | POST   | Fetch districts for a state  |
| `/api/court-complexes`       | POST   | Fetch court complexes        |
| `/api/courts`                | POST   | Fetch courts in a complex    |
| `/api/cause-list`            | POST   | Fetch cause list for a court |
| `/api/all-courts-cause-list` | POST   | Fetch all courts cause lists |
| `/api/cause-list-pdf`        | POST   | Generate PDF                 |

## Troubleshooting

### Backend not starting

- Check if port 5000 is free
- Verify Python version: `python --version`
- Ensure all dependencies installed

### Frontend not loading

- Check if backend is running
- Verify Node.js version: `node --version`
- Clear browser cache

### CORS errors

- Ensure Flask-CORS is installed
- Restart backend server

## License

This project is for educational purposes.

## Contributing

Pull requests are welcome!

---

**Built with ❤️ By Syeda Shamama Afeef**
