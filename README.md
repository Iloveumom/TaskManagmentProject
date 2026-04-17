#Task Management Project (Vue + Django)

A full-stack Task Management application built with:

**Frontend:** Vue 3 + Vite + Tailwind CSS
**Backend:** Django + Django REST Framework
**Package Manager (Backend):** Poetry
**Process Runner:** concurrently

---

# Project Structure

```
TaskManagmentProject/
├── frontend/        # Vue App
├── backend/         # Django API
├── package.json     # Root (runs both)
```

---

# Prerequisites

Make sure you have installed:

   Node.js (v16+)
  Python (3.10+)
  Poetry

---

## Installation Guide

### Clone the Project

```
git clone <your-repo-url>
cd TaskManagmentProject
```

---

##  Setup (Django + Poetry)

```
cd backend
poetry install
```

### Run backend server:

```
poetry run python manage.py runserver
```

Backend runs at:

```
http://127.0.0.1:8000
```

---

## Frontend Setup (Vue)

```
cd frontend
npm install
```

### Run frontend:

```
npm run dev
```

  Frontend runs at:

```
http://localhost:5173
```

---

## Run Full Project (Frontend + Backend Together)

Go to root folder:

```
cd TaskManagmentProject
npm install
npm run dev
```

This uses **concurrently** to run both servers in one command.

---

## Root Scripts

```
"scripts": {
  "dev": "concurrently \"npm run frontend\" \"npm run backend\"",
  "frontend": "cd frontend && npm run dev",
  "backend": "cd backend && poetry run python manage.py runserver"
}
```

---

## API Endpoints

Base URL:

```
http://127.0.0.1:8000/api/
```

Example:

```
GET /api/boards/
```

---

## 🔗 Frontend to Backend Connection

Use Axios in frontend:

```js
axios.get('/api/boards/')
```

Make sure Vite proxy is configured to avoid CORS issues.

---

## Important Notes

* Frontend runs on port **5173**
* Backend runs on port **8000**
* Django root (`/`) may show 404 — this is normal
* Backend is used only for APIs

---

## Production Build

### Build frontend:

```
cd frontend
npm run build
```

   Then serve `dist/` using Django or Nginx

---

##Features
  Register & Login
  Simple  Authentication (JWT)
  Board Management & List Management & Task  Management
  REST API Integration
  Clean UI with Tailwind
  Scalable Folder Structure

---

## Future Improvements

   Authentication (JWT)
   Real-time updates
   Drag & Drop tasks
   Deployment (Docker / Nginx)

---

##  Author

Jitender Bhatia

---
    Support

If you like this project, give it a ⭐ on GitHub!

##  License

MIT License
