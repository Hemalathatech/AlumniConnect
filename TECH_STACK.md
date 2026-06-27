# 🛠️ AlumniConnect Technology Stack & Tools Reference

This document provides a detailed breakdown of all the technologies, frameworks, libraries, and tools used in the AlumniConnect application.

---

## 💻 Frontend (React Application)
The user interface is built as a single-page application (SPA) focused on user experience, smooth animations, and responsive layouts.

### Core Frameworks & Build Tools
* **[React.js (v19)](https://react.dev/)**: The core library used for building interactive, component-based user interfaces.
* **[Vite](https://vitejs.dev/)**: The build tool and dev server. It is extremely fast and compiles the React application using Hot Module Replacement (HMR) during development.

### UI Styling & Icons
* **[Tailwind CSS (v4)](https://tailwindcss.com/)**: A utility-first CSS framework used for fast, modern, and responsive UI design without writing custom CSS files.
* **[Lucide React](https://lucide.dev/)**: A clean and modern vector icon pack used to display iconography across the dashboard, buttons, and navigation bars.

### Routing & State Management
* **[React Router DOM (v7)](https://reactrouter.com/)**: Handles client-side routing, allowing users to navigate between pages (e.g., Home, Directory, Dashboard) without triggering a full page reload.

### Animations
* **[Framer Motion](https://www.framer.com/motion/)**: A production-ready animation library for React. It is used to power smooth, premium page transitions and interactive micro-animations.

### API Integration
* **[Axios](https://axios-http.com/)**: A promise-based HTTP client used to fetch and send data between the React frontend and the Node.js backend API.

### Code Quality & Standards
* **[ESLint](https://eslint.org/)**: A linting tool that analyzes Javascript code to find problems, enforce best practices, and maintain consistent code formatting.

---

## ⚙️ Backend (Node.js & Express API)
The backend acts as the central server and database coordinator for the application.

### Core Server & API Routing
* **[Express.js (v5)](https://expressjs.com/)**: A fast, minimalist web framework for Node.js used to build the REST API endpoints that the frontend talks to.

### Database Connection
* **[Mongoose (v9)](https://mongoosejs.com/)**: A MongoDB object modeling tool (ODM). It provides schema validation and allows the backend to interact with the MongoDB database.

### User Authentication & Security
* **[JSON Web Token (JWT)](https://jwt.io/)**: Used for secure user authentication. Once a user logs in, the backend issues a signed token which the frontend attaches to subsequent requests to access protected routes.
* **[BcryptJS](https://github.com/dcodeIO/bcrypt.js)**: A password-hashing function used to secure user credentials before saving them to the MongoDB database.

### Payment Integration
* **[Razorpay SDK](https://razorpay.com/)**: Integration for the Razorpay payment gateway to securely process transactions (e.g., alumni donations).

### File Uploads & Security Middleware
* **[Multer](https://github.com/expressjs/multer)**: A Node.js middleware for handling file uploads (`multipart/form-data`), used for uploading profile pictures, resumes, etc.
* **[CORS (Cross-Origin Resource Sharing)](https://github.com/expressjs/cors)**: Security middleware that permits your React frontend (running on a different domain or port) to safely make API calls to your backend server.

### Environment & Utilities
* **[Dotenv](https://github.com/motdotla/dotenv)**: Loads environment variables from a `.env` file into `process.env` so database strings and secrets are not hardcoded.
* **[Morgan](https://github.com/expressjs/morgan)**: An HTTP request logger middleware for Node.js that logs details of incoming requests to the console for easier debugging.
* **[Nodemon](https://nodemon.io/)** *(Dev only)*: Automatically restarts the Node server in your terminal whenever you edit any backend files.

---

## 🤖 AI Service (Python Machine Learning API)
A standalone machine learning service that runs recommendation algorithms.

### Core Framework
* **[Flask](https://flask.palletsprojects.com/)**: A lightweight Python micro-framework used to build simple REST APIs, making Python's machine learning capabilities accessible to the Node.js backend.

### Machine Learning & Data Processing
* **[Scikit-learn](https://scikit-learn.org/)**: A robust machine learning library in Python. In this project, it is used for tasks like feature extraction, similarity computation (e.g., Cosine Similarity), and building recommendation engines.
* **[Pandas](https://pandas.pydata.org/)**: A data analysis library used to load, clean, and manipulate tabular data (like matching alumni profiles to jobs).
* **[NumPy](https://numpy.org/)**: A library for numerical computations, used internally to handle vector/matrix representations of features.

### WSGI Server & Security
* **[Flask-CORS](https://flask-cors.readthedocs.io/)**: Enables Cross-Origin Resource Sharing specifically for the Python Flask server so the Node.js backend can make fetch requests to it.
* **[Gunicorn](https://gunicorn.org/)**: A production-grade WSGI HTTP Server for Python web applications, used to run the Flask app efficiently when deployed to the cloud.
