# Quick Start Guide

## 🚀 Start the Application in 3 Steps

### Step 1: Install Backend Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### Step 2: Start Backend Server (Terminal 1)
```bash
cd backend
uvicorn main:app --reload --port 8000
```

Keep this terminal running. You should see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
```

### Step 3: Start Frontend Server (Terminal 2)
Open a new terminal and run:
```bash
npm start
```

The browser will automatically open to `http://localhost:3000`

## 🎯 Access the Admin Panel

1. Click the **"Admin Panel"** button in the top-right corner
2. Or navigate directly to: `http://localhost:3000/admin`

## ✨ Try These Actions

1. **Add a User**: Click "Add User" button
   - Name: John Doe
   - Email: john@example.com
   - Role: Admin

2. **Edit a User**: Click "Edit" on any user row

3. **Delete a User**: Click "Delete" (with confirmation)

## 📚 API Documentation

Visit `http://localhost:8000/docs` for interactive API documentation (Swagger UI)

## 🔧 Test API Directly

```bash
# Create a user
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Smith", "email": "jane@example.com", "role": "user"}'

# Get all users
curl http://localhost:8000/api/users
```

## ❓ Having Issues?

- **Backend not starting?** Make sure Python 3.8+ is installed
- **Frontend not connecting?** Ensure backend is running on port 8000
- **Port already in use?** Change the port: `uvicorn main:app --reload --port 8001`

## 📖 Full Documentation

See `PROJECT_README.md` for complete documentation.
