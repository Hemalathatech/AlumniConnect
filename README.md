# 🎓 ALUMNICONNECT

ALUMNICONNECT is a comprehensive platform designed to bridge the gap between alumni and current students. It features AI-powered career recommendations, a mentorship platform, an alumni directory, job boards, and an admin dashboard for full system management.

## 🌟 Key Features
- **AI Job & Mentorship Recommendations**: Get personalized career and mentorship matches based on profile data.
- **Alumni Directory & Profiles**: Browse detailed alumni profiles with academic and professional backgrounds.
- **Job Board**: View and post job opportunities (filtered by Private/Government sectors).
- **Admin Dashboard**: Manage users, filter alumni data, and oversee platform activity.
- **Event Management**: Stay updated on upcoming alumni events and notifications.
- **Secure Authentication**: Robust login/registration system with JWT.
- **Donation Portal**: Integrated Razorpay gateway for alumni contributions.

## 🛠️ Technology Stack
### Frontend
- **React.js (v19)** with **Vite**
- **Tailwind CSS** for responsive, modern UI
- **React Router** for navigation
- **Axios** for API requests
- **Framer Motion** & **Lucide React** for animations and icons

### Backend
- **Node.js** & **Express.js**
- **MongoDB** & **Mongoose** for database management
- **JWT** & **Bcrypt.js** for authentication
- **Multer** for file uploads
- **Razorpay** for payment processing

### AI Service
- **Python** & **Flask**
- **Scikit-Learn**, **Pandas**, & **NumPy** for data processing and machine learning

## 📋 Prerequisites
Before you begin, ensure you have the following installed on your system:
- [Node.js](https://nodejs.org/en/download/) (v16 or higher)
- [Python](https://www.python.org/downloads/) (v3.8 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (Running locally or via MongoDB Atlas)
- [Git](https://git-scm.com/downloads)

## 🚀 Installation & Setup

Follow these steps to get the full project running on your local machine.

### 1. Clone or Extract the Project
Extract the source code folders to your local machine. Open the main project folder in your code editor (like VS Code).

### 2. Setup the Backend
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install the required Node dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` folder and add your environment variables (e.g., Database URI, JWT Secret, Razorpay Keys). Example:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   RAZORPAY_KEY_ID=your_razorpay_key
   RAZORPAY_KEY_SECRET=your_razorpay_secret
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The server should now be running.*

### 3. Setup the Frontend
1. Open a **new terminal window** and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install the required Node dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The application should now be accessible in your browser (usually at `http://localhost:5173`).*

### 4. Setup the AI Service
1. Open a **third terminal window** and navigate to the `ai-service` folder:
   ```bash
   cd ai-service
   ```
2. Install the required Python packages using `pip`:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the Flask server:
   ```bash
   python app.py
   ```
   *The AI service should now be running.*

## 🎉 Usage
Once all three servers (Frontend, Backend, AI Service) are running simultaneously in their respective terminals, you can open your browser to the frontend URL and start using ALUMNICONNECT!

## 📁 Project Structure
- `/frontend`: React client code
- `/backend`: Node/Express server, API routes, models
- `/ai-service`: Python/Flask server for AI logic
