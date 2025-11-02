# Full-Stack User Admin System

A complete full-stack application with React frontend, Python FastAPI backend, and SQLite database featuring user administration with CRUD operations.

## 🏗️ Project Structure

```
/vercel/sandbox/
├── backend/                 # Python FastAPI Backend
│   ├── main.py             # FastAPI application with CRUD endpoints
│   ├── models.py           # SQLAlchemy User model
│   ├── database.py         # Database configuration
│   ├── schemas.py          # Pydantic schemas for validation
│   ├── requirements.txt    # Python dependencies
│   └── README.md           # Backend documentation
├── src/                    # React Frontend
│   ├── pages/
│   │   └── AdminPage.js    # Main admin page with user management
│   ├── components/
│   │   ├── UserTable.js    # Table component to display users
│   │   └── UserModal.js    # Modal for add/edit user forms
│   ├── services/
│   │   └── api.js          # API service layer for backend calls
│   └── App.js              # Main app with routing
└── package.json            # Node.js dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Python 3.8 or higher
- pip (Python package manager)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Start the FastAPI server:**
   ```bash
   uvicorn main:app --reload --port 8000
   ```

   The backend API will be available at: `http://localhost:8000`
   
   API Documentation (Swagger UI): `http://localhost:8000/docs`

### Frontend Setup

1. **Navigate to project root:**
   ```bash
   cd /vercel/sandbox
   ```

2. **Install Node.js dependencies (already done):**
   ```bash
   npm install
   ```

3. **Start the React development server:**
   ```bash
   npm start
   ```

   The frontend will be available at: `http://localhost:3000`

## 📋 Features

### Backend (FastAPI)
- ✅ RESTful API with CRUD operations
- ✅ SQLite database with SQLAlchemy ORM
- ✅ Pydantic schemas for data validation
- ✅ CORS middleware for frontend communication
- ✅ Automatic API documentation with Swagger UI
- ✅ Error handling and validation

### Frontend (React)
- ✅ Modern, responsive UI with Tailwind CSS
- ✅ User table with sorting and display
- ✅ Add new user with modal form
- ✅ Edit existing users
- ✅ Delete users with confirmation
- ✅ Form validation
- ✅ Loading states and error handling
- ✅ React Router for navigation
- ✅ Axios for API communication

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/{id}` | Get user by ID |
| POST | `/api/users` | Create new user |
| PUT | `/api/users/{id}` | Update user |
| DELETE | `/api/users/{id}` | Delete user |

### Example API Request

**Create User:**
```bash
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "role": "admin"
  }'
```

**Get All Users:**
```bash
curl http://localhost:8000/api/users
```

## 🎨 User Interface

### Admin Panel
- Access the admin panel by clicking the "Admin Panel" button in the top-right corner
- Or navigate directly to: `http://localhost:3000/admin`

### Features:
1. **View Users**: See all users in a responsive table
2. **Add User**: Click "Add User" button to open modal form
3. **Edit User**: Click "Edit" button on any user row
4. **Delete User**: Click "Delete" button with confirmation dialog
5. **Form Validation**: Real-time validation for name, email, and role

## 🗄️ Database Schema

### User Table
| Column | Type | Description |
|--------|------|-------------|
| id | Integer | Primary key (auto-increment) |
| name | String | User's full name |
| email | String | User's email (unique) |
| role | String | User role (user, admin, moderator, editor) |
| created_at | DateTime | Timestamp of creation |

## 🛠️ Technologies Used

### Backend
- **FastAPI**: Modern, fast web framework for building APIs
- **SQLAlchemy**: SQL toolkit and ORM
- **Pydantic**: Data validation using Python type annotations
- **Uvicorn**: ASGI server for FastAPI
- **SQLite**: Lightweight database

### Frontend
- **React 18**: JavaScript library for building user interfaces
- **React Router**: Declarative routing for React
- **Axios**: Promise-based HTTP client
- **Tailwind CSS**: Utility-first CSS framework
- **AOS**: Animate on scroll library

## 📝 Usage Instructions

### Running Both Servers

**Terminal 1 - Backend:**
```bash
cd backend
uvicorn main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
npm start
```

### Testing the Application

1. Start both backend and frontend servers
2. Open browser to `http://localhost:3000`
3. Click "Admin Panel" button in top-right
4. Try adding, editing, and deleting users
5. Check the backend API docs at `http://localhost:8000/docs`

## 🔍 Troubleshooting

### Backend Issues
- **Port already in use**: Change port with `--port 8001`
- **Module not found**: Run `pip install -r requirements.txt`
- **Database errors**: Delete `users.db` file and restart server

### Frontend Issues
- **API connection failed**: Ensure backend is running on port 8000
- **CORS errors**: Check CORS middleware in `backend/main.py`
- **Build errors**: Run `npm install` to ensure all dependencies are installed

## 🎯 Next Steps

Potential enhancements:
- Add authentication and authorization
- Implement pagination for large user lists
- Add search and filter functionality
- Include user profile images
- Add more user fields (phone, address, etc.)
- Implement role-based access control
- Add unit and integration tests
- Deploy to production (Vercel for frontend, Heroku/Railway for backend)

## 📄 License

This project is open source and available for educational purposes.
