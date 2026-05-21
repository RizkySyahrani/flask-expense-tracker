# Expense Tracker

A simple expense tracker web app that lets users add, view, and delete expense entries. The project includes a Python Flask backend for storing expense data in a local JSON file and a lightweight frontend built with plain HTML, CSS, and JavaScript.

## What it does

- Displays a list of expenses
- Calculates total expense amount and item count
- Adds new expenses via a form
- Deletes expenses from the list
- Persists data in `backend/data.json`

## Tech stack

- **Backend**: Python + Flask
  - Provides REST API endpoints for `GET`, `POST`, and `DELETE` operations
  - Reads and writes expense records to `backend/data.json`
- **Frontend**: HTML, CSS, JavaScript
  - Uses native browser `fetch()` calls to communicate with the backend
  - Dynamically renders expenses and updates the UI
- **Data storage**: JSON file
  - Simple file-based persistence for development and local use
  - The data will appear in `data.json` file after you add a new expenses

## Installation

1. Open a terminal in the project root:

   cd d:\expense-tracker

2. Install Python dependencies in the backend folder (if not already installed):

   cd backend
   pip install flask flask-cors

## Run the project

1. Start the backend server:

   cd d:\expense-tracker\backend
   python app.py

2. Open your browser and visit:

   http://localhost:5000/

## Notes

- The frontend is served by Flask using `index.html` and `app.js` from the `frontend` folder.
- Expense data is stored locally in `backend/data.json`.
- This project is intended for learning and development use.
