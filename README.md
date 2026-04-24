# 📁 ProjectVault — Student Project Management System

A full-stack web application built with **Node.js** and **Express** for managing student development projects. No CDN links, no external UI frameworks — just clean, hand-written code.

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Start the server
```bash
npm start
```

### 3. Open in browser
```
http://localhost:3000
```

---

## 📂 Folder Structure

```
student-pm/
├── server.js              # Express server entry point
├── package.json
├── data/
│   └── projects.json      # JSON file storage (auto-created)
├── routes/
│   └── projects.js        # REST API routes (full CRUD)
└── public/
    ├── index.html         # Home page
    ├── projects.html      # Projects listing page
    ├── form.html          # Add / Edit project form
    ├── css/
    │   └── style.css      # All styles (dark theme, responsive)
    └── js/
        ├── nav.js         # Navbar (hamburger, active link)
        ├── toast.js       # Toast notification system
        ├── projects.js    # Projects page logic (CRUD, search, filter)
        └── form.js        # Form page logic (add/edit)
```

---

## 🔌 REST API Endpoints

| Method | Endpoint              | Action              |
|--------|-----------------------|---------------------|
| GET    | /api/projects         | Get all projects    |
| GET    | /api/projects/:id     | Get single project  |
| POST   | /api/projects         | Create new project  |
| PUT    | /api/projects/:id     | Update project      |
| DELETE | /api/projects/:id     | Delete project      |

---

## ✨ Features

- **Full CRUD** — Add, view, edit, delete projects
- **Search & Filter** — By title, student name, tools, or status
- **Dark Professional Theme** — Navy, black, gold accents
- **Responsive Design** — Works on mobile, tablet, desktop
- **Smooth Animations** — Fade-in, hover effects, transitions
- **Toast Notifications** — Feedback on every action
- **Delete Confirmation Modal** — Safe deletion UX
- **JSON File Storage** — No database needed
- **No CDN** — All CSS and JS are served locally

---

## 🛠 Tech Stack

- **Backend**: Node.js, Express
- **Frontend**: Vanilla HTML, CSS, JavaScript (Fetch API)
- **Storage**: JSON file (`data/projects.json`)
- **Fonts**: Google Fonts (Playfair Display + DM Sans) — loaded via CSS @import
