# Solexity AI - Complete MERN Stack Setup Guide

This guide will help you set up the complete MERN stack application for the Solexity AI Extension Website.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- MongoDB (local or cloud)
- Git

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd solexity-downloader-web

# Install all dependencies (frontend + backend)
npm run install:all
```

### 2. Environment Setup

Create the backend environment file:

```bash
# Navigate to backend directory
cd backend

# Create config.env file
echo "PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/solexity_db
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=30d
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100" > config.env
```

### 3. Start MongoDB

**Option A: Local MongoDB**
```bash
# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a free cluster
3. Get your connection string
4. Update `MONGO_URI` in `backend/config.env`

### 4. Start the Application

**Option A: Start both frontend and backend together**
```bash
# From the root directory
npm run dev:full
```

**Option B: Start separately**
```bash
# Terminal 1 - Backend
npm run backend

# Terminal 2 - Frontend
npm run dev
```

### 5. Verify Installation

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/api/health

## 🔧 Manual Setup (Step by Step)

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create environment file:**
```bash
# Create config.env file with the following content:
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/solexity_db
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=30d
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

4. **Start the server:**
```bash
npm run dev
```

### Frontend Setup

1. **Navigate to root directory:**
```bash
cd ..
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

## 🧪 Testing the Setup

### Test Backend API

```bash
# Run the test script
node test-backend.js
```

Expected output:
```
🧪 Testing Solexity AI Backend API...

1. Testing health endpoint...
✅ Health check: Solexity AI Backend is running 🚀
   Environment: development
   Timestamp: 2024-01-01T12:00:00.000Z

2. Testing root endpoint...
✅ Root endpoint: Welcome to Solexity AI Backend API
   Version: 1.0.0

3. Testing users endpoint...
✅ Users endpoint: success
   User count: 0

4. Testing analytics endpoint...
✅ Analytics endpoint: success
   Analytics count: 0

5. Testing downloads endpoint...
✅ Downloads endpoint: success
   Downloads count: 0

6. Testing download links endpoint...
✅ Download links endpoint: success
   Available browsers: chrome, firefox, edge

🎉 All tests passed! Backend is working correctly.
```

### Test Frontend

1. Open http://localhost:3000
2. Check that all sections load properly
3. Test the download buttons
4. Verify analytics tracking in browser console

## 📊 Database Verification

### Connect to MongoDB

```bash
# Connect to MongoDB shell
mongosh

# Use the database
use solexity_db

# Check collections
show collections

# Should show: users, analytics, downloads
```

### Test Data Creation

```bash
# Test creating a user via API
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "browser": "chrome"
  }'

# Test creating analytics entry
curl -X POST http://localhost:5000/api/analytics \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "page_visited",
    "eventData": {"pageName": "homepage"},
    "browser": "chrome"
  }'

# Test creating download record
curl -X POST http://localhost:5000/api/downloads \
  -H "Content-Type: application/json" \
  -d '{
    "browser": "chrome",
    "platform": "windows",
    "downloadType": "webstore"
  }'
```

## 🚨 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   ```
   Error: MongoDB connection error: MongoNetworkError
   ```
   **Solution:** Ensure MongoDB is running and connection string is correct

2. **Port Already in Use**
   ```
   Error: listen EADDRINUSE: address already in use :::5000
   ```
   **Solution:** Change PORT in config.env or kill the process using port 5000

3. **CORS Error**
   ```
   Access to fetch at 'http://localhost:5000/api/health' from origin 'http://localhost:3000' has been blocked by CORS policy
   ```
   **Solution:** Check CORS_ORIGIN in config.env matches your frontend URL

4. **Module Not Found**
   ```
   Error: Cannot find module 'helmet'
   ```
   **Solution:** Run `npm install` in the backend directory

5. **PowerShell Execution Policy**
   ```
   npm : File cannot be loaded because running scripts is disabled
   ```
   **Solution:** Run PowerShell as Administrator and execute:
   ```powershell
   Set-ExecutionPolicy RemoteSigned
   ```

### Debug Mode

Enable debug logging:

```bash
# Backend debug
DEBUG=* npm run dev

# Frontend debug
npm run dev -- --debug
```

## 🔒 Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Use HTTPS in production
- [ ] Set up proper CORS origins
- [ ] Configure rate limiting
- [ ] Set up MongoDB authentication
- [ ] Use environment variables for sensitive data

## 📈 Production Deployment

### Backend (Heroku/Railway/Render)

1. **Set environment variables:**
   - `NODE_ENV=production`
   - `MONGO_URI=your-production-mongodb-uri`
   - `JWT_SECRET=your-production-secret`
   - `CORS_ORIGIN=https://your-frontend-domain.com`

2. **Deploy:**
   ```bash
   git push heroku main
   ```

### Frontend (Vercel/Netlify)

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy the `build` folder**

3. **Set environment variables:**
   - `VITE_API_URL=https://your-backend-domain.com/api`

## 📞 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Verify all prerequisites are installed
3. Check the console for error messages
4. Contact: m.chunawala@somaiya.edu

## 🎉 Success!

Once everything is working:

- ✅ Backend API responding on port 5000
- ✅ Frontend running on port 3000
- ✅ MongoDB connected
- ✅ Analytics tracking working
- ✅ Download tracking working

Your MERN stack application is ready for development! 🚀
