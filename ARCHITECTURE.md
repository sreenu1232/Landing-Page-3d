# System Architecture

## 📊 Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                      │
│                     http://localhost:3000                    │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐         ┌──────────────┐                  │
│  │   App.js     │────────▶│  AdminPage   │                  │
│  │  (Routing)   │         │              │                  │
│  └──────────────┘         └──────┬───────┘                  │
│                                   │                          │
│                    ┌──────────────┼──────────────┐          │
│                    │              │              │          │
│              ┌─────▼─────┐  ┌────▼─────┐  ┌────▼─────┐    │
│              │ UserTable │  │UserModal │  │ api.js   │    │
│              │           │  │          │  │(Service) │    │
│              └───────────┘  └──────────┘  └────┬─────┘    │
│                                                 │          │
└─────────────────────────────────────────────────┼──────────┘
                                                  │
                                    HTTP Requests │ (Axios)
                                                  │
┌─────────────────────────────────────────────────▼──────────┐
│                    BACKEND (FastAPI)                        │
│                   http://localhost:8000                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                    main.py                            │  │
│  │  ┌────────────────────────────────────────────────┐  │  │
│  │  │  API Endpoints                                  │  │  │
│  │  │  • GET    /api/users          (List all)       │  │  │
│  │  │  • GET    /api/users/{id}     (Get one)        │  │  │
│  │  │  • POST   /api/users          (Create)         │  │  │
│  │  │  • PUT    /api/users/{id}     (Update)         │  │  │
│  │  │  • DELETE /api/users/{id}     (Delete)         │  │  │
│  │  └────────────────────────────────────────────────┘  │  │
│  └──────────────────────┬───────────────────────────────┘  │
│                         │                                   │
│  ┌──────────────────────▼───────────────────────────────┐  │
│  │              schemas.py (Validation)                  │  │
│  │  • UserBase, UserCreate, UserUpdate, User            │  │
│  └──────────────────────┬───────────────────────────────┘  │
│                         │                                   │
│  ┌──────────────────────▼───────────────────────────────┐  │
│  │              models.py (ORM Models)                   │  │
│  │  • User Model (SQLAlchemy)                           │  │
│  └──────────────────────┬───────────────────────────────┘  │
│                         │                                   │
│  ┌──────────────────────▼───────────────────────────────┐  │
│  │           database.py (DB Connection)                 │  │
│  │  • SQLAlchemy Engine & Session                       │  │
│  └──────────────────────┬───────────────────────────────┘  │
│                         │                                   │
└─────────────────────────┼───────────────────────────────────┘
                          │
                          ▼
                  ┌───────────────┐
                  │   users.db    │
                  │   (SQLite)    │
                  └───────────────┘
```

## 🔄 Data Flow

### Creating a User (POST Request)

```
1. User clicks "Add User" button
   ↓
2. UserModal form opens
   ↓
3. User fills form and clicks "Create"
   ↓
4. AdminPage calls userAPI.createUser(data)
   ↓
5. api.js sends POST to http://localhost:8000/api/users
   ↓
6. FastAPI receives request in main.py
   ↓
7. Pydantic validates data (schemas.py)
   ↓
8. SQLAlchemy creates User model (models.py)
   ↓
9. Data saved to users.db (SQLite)
   ↓
10. Response sent back to frontend
   ↓
11. AdminPage refreshes user list
   ↓
12. UserTable displays updated data
```

## 🗂️ File Responsibilities

### Backend Files

| File | Purpose |
|------|---------|
| `main.py` | FastAPI app, CRUD endpoints, CORS middleware |
| `models.py` | SQLAlchemy User model (database schema) |
| `database.py` | Database connection and session management |
| `schemas.py` | Pydantic schemas for request/response validation |
| `requirements.txt` | Python dependencies |

### Frontend Files

| File | Purpose |
|------|---------|
| `App.js` | Main app with React Router setup |
| `pages/AdminPage.js` | Admin page container, state management |
| `components/UserTable.js` | Display users in table format |
| `components/UserModal.js` | Form for add/edit user |
| `services/api.js` | Axios API service layer |

## 🔐 Security Features

- ✅ Email validation (Pydantic)
- ✅ Unique email constraint (Database)
- ✅ CORS protection (FastAPI middleware)
- ✅ Input sanitization (Pydantic schemas)
- ✅ SQL injection protection (SQLAlchemy ORM)

## 🎨 UI Components

```
AdminPage
├── Header (Title + Add User Button)
├── Error Display (if API fails)
├── UserTable
│   ├── Table Header
│   └── User Rows
│       ├── User Data (ID, Name, Email, Role, Date)
│       └── Actions (Edit, Delete buttons)
└── UserModal (Conditional)
    ├── Form Fields (Name, Email, Role)
    ├── Validation Messages
    └── Action Buttons (Cancel, Save)
```

## 📡 API Communication

### Request Flow
```
React Component → api.js → Axios → FastAPI → SQLAlchemy → SQLite
```

### Response Flow
```
SQLite → SQLAlchemy → FastAPI → Axios → api.js → React Component
```

## 🛠️ Technology Stack

### Frontend
- **React 18**: UI library
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **Tailwind CSS**: Styling

### Backend
- **FastAPI**: Web framework
- **SQLAlchemy**: ORM
- **Pydantic**: Data validation
- **Uvicorn**: ASGI server

### Database
- **SQLite**: Embedded database

## 🚀 Deployment Considerations

### Frontend (Vercel/Netlify)
- Build: `npm run build`
- Serve: `build/` directory
- Environment: Set API_BASE_URL

### Backend (Heroku/Railway/Render)
- Runtime: Python 3.8+
- Start: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Database: Upgrade to PostgreSQL for production

### Database
- Development: SQLite (file-based)
- Production: PostgreSQL/MySQL (recommended)
