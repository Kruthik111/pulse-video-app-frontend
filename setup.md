# 📺 Pulse Frontend Setup Guide

Welcome to the **Pulse Frontend**! This is a modern React application built with **Vite** and **Tailwind CSS**.

---

## 🛠 Prerequisites

Ensure you have the following installed on your local machine:
- **Node.js** (>= 18.x)
- **npm** (comes with Node.js)
- **Pulse Backend** (Recommended to have the backend running at `http://localhost:5000`)

---

## 🏗 Initial Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Setup**:
    The frontend is pre-configured to communicate with the backend at `http://localhost:5000`. If your backend is running on a different port, update the `AuthContext.jsx` or your configuration.

---

## 🚀 Running the App

### Start Development Server
This will launch the app with Hot Module Replacement (HMR).
```bash
npm run dev
```

The app will be accessible at `http://localhost:5173`.

### Build for Production
To generate a production bundle:
```bash
npm run build

# Preview production build
npm run preview
```

---

## 🎨 Design & Components

- **Vite**: Ultra-fast build tool.
- **Tailwind CSS**: Utility-first styling.
- **Lucide React**: Modern icons.
- **Axios**: API communication.
- **AuthContext**: React context for managing user authentication and RBAC.

---

## 📱 Authentication & RBAC

The frontend implements **Role-Based Access Control (RBAC)**:
- **Viewer**: Can see home and library.
- **Editor**: Can upload and manage videos.
- **Admin**: Full access, including moderation tools.

Users are automatically redirected to `/login` if not authenticated.
Protected routes use the `ProtectedRoute` component to enforce role requirements.
