# Blood Donor Finder System with Notification Feature

A full-stack web application that helps requesters search for blood donors by blood group and city, save unmatched requests, and trigger a notification when a new donor matches a pending request.

## Tech Stack

- Frontend: React, HTML, CSS, JavaScript, Vite
- Backend: Python, Django, Django REST Framework
- Database: SQLite

## Project Structure

- `backend/` Django project and REST APIs
- `frontend/` React application with dark theme UI

## Backend APIs

- `POST /add-donor`
- `GET /search-donor`
- `POST /add-request`
- `GET /all-donors`

## Features

- Donor registration with persistent database storage
- Search donors by blood group and location
- Save requests when no donor is found
- Notification simulation when a new donor satisfies pending requests
- Responsive dark theme interface
- Basic validation on both frontend and backend

## Run the Backend

```bash
cd backend
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Backend runs on `http://127.0.0.1:8000`.

## Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://127.0.0.1:5173`.

The Vite dev server proxies API requests to the Django backend automatically.

## Verification

- Backend tests: `python manage.py test`
- Frontend production build: `npm run build`
