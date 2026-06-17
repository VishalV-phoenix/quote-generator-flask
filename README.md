# Daily Sparks - Motivational Quote Generator

A beautiful, modern single-page Flask web application that generates random motivational quotes without page refreshes.

## Features
- **Modern UI/UX**: Clean dark-mode layout with a premium glassmorphic quote card, subtle neon/pink ambient background glow, and smooth animations.
- **Dynamic Updates**: Fetches new quotes dynamically via a JSON API endpoint (`/api/quote`) using Vanilla JS `fetch()`.
- **Predefined Quotes**: Loaded with 20 handpicked motivational quotes.
- **Loading Transition**: Smooth fade-out and fade-in transitions when fetching new quotes.

## Tech Stack
- **Backend**: Python, Flask
- **Frontend**: HTML5, Vanilla CSS, Vanilla JavaScript
- **Icons**: FontAwesome 6

## Getting Started

### Prerequisites
Make sure you have Python 3 installed. You can check your version with:
```bash
python --version
```

### Installation

1. Navigate to the project directory:
   ```bash
   cd "E:\vishal\kaggle ai agents\agy-cli-projects"
   ```

2. (Optional but recommended) Create a virtual environment:
   ```bash
   python -m venv venv
   ```
   Activate the virtual environment:
   - **Windows (PowerShell)**:
     ```powershell
     .\venv\Scripts\Activate.ps1
     ```
   - **Windows (CMD)**:
     ```cmd
     .\venv\Scripts\activate.bat
     ```
   - **macOS/Linux**:
     ```bash
     source venv/bin/activate
     ```

3. Install Flask:
   ```bash
   pip install flask
   ```

### Running the Application

1. Start the Flask dev server:
   ```bash
   python app.py
   ```

2. Open your web browser and go to:
   [http://127.0.0.1:5000](http://127.0.0.1:5000)

3. Click **"New Spark"** to load a new motivational quote!
