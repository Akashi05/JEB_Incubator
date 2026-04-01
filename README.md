# JEB Incubator Platform

**Project Code:** `G-SVR-500-COT-5-1-survivor-22`

## Description

This project is a modern web application for the **JEB Incubator** platform, featuring a robust Django backend and a dynamic Next.js frontend. The platform is designed to showcase startups, connect founders with investors, and manage the incubator's ecosystem.

The backend provides a comprehensive REST API for managing startups, users, events, and other key resources. The frontend offers a clean, responsive interface for browsing the startup catalog and handling user authentication, styled with Tailwind CSS.

---

## ✨ Features

-   **Backend:** Built with Django and Django REST Framework, offering secure endpoints for authentication (`/authentication/login/`) and startup data management (`/startups/`).
-   **Frontend:** A server-rendered Next.js application with dedicated pages for user login and startup listing.
-   **Database:** Comes pre-populated with sample startup data, including names, sectors, and founder details, to facilitate immediate testing.
-   **Responsive Design:** The frontend is fully optimized for desktop, tablet, and mobile devices, featuring a clean, gradient-styled UI.

---

## 🔧 Prerequisites

Before you begin, ensure you have the following installed on your system:

-   **Python:** `3.10+`
-   **Node.js:** `18+`
-   **Package Managers:** `pip` and `npm`
-   **Version Control:** `Git`
-   **Python Imaging Library:** `pip install Pillow` (required for image handling in Django)

---

## 🚀 Installation & Setup

To get the project up and running locally, follow these steps.

### 1. Backend Setup (Django)

First, set up and run the backend server.

```bash
# 1. Clone the repository (if you haven't already)
# git clone <your-repository-url>

# 2. Navigate to the backend directory
cd incubator-jeb-backend

# 3. Create and activate a virtual environment (recommended)
python3 -m venv venv
source venv/bin/activate  # On macOS/Linux
# venv\Scripts\activate  # On Windows

# 4. Install dependencies from requirements.txt
pip install -r requirements.txt

# 5. Apply database migrations
python3 manage.py migrate

# 6. Run the development server (will be available at http://127.0.0.1:8000)
python3 manage.py runserver
```

### 2. Frontend Setup (Next.js)

Next, in a **new terminal window**, set up and run the frontend application.

```bash
# 1. Navigate to the frontend directory from the project root
cd incubator-jeb-frontend

# 2. Install dependencies using npm
npm install

# 3. Run the development server (will be available at http://localhost:3000)
npm run dev
```

You can now access the application by navigating to `http://localhost:3000` in your web browser.

---

## 📞 Contact

For any issues, questions, or suggestions, please feel free to:
-   Contact the team at **G-SVR-500-COT-5-1-survivor-22**.
-   [Open an issue](<https://github.com/EpitechPGE3-2025/G-SVR-500-COT-5-1-survivor-22.git>) on the project's GitHub repository.