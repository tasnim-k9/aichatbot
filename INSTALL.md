# Quick Installation Guide

## 🚀 Simple Setup (Workaround for PowerShell Issues)

### Step 1: Install Frontend Dependencies
```bash
# In the root directory
npm install
```

### Step 2: Install Backend Dependencies
```bash
# Navigate to backend directory
cd backend
npm install
```

### Step 3: Install Missing Backend Dependencies
If you get module not found errors, install these manually:
```bash
# In the backend directory
npm install helmet morgan express-rate-limit nodemon --save
```

### Step 4: Start the Application

**Option A: Start Backend First**
```bash
# In backend directory
npm run dev
```

**Option B: Start Frontend (in a new terminal)**
```bash
# In root directory
npm run dev
```

## 🔧 Alternative: Use Command Prompt Instead of PowerShell

If PowerShell continues to give execution policy errors:

1. Open Command Prompt (cmd) instead of PowerShell
2. Navigate to your project directory
3. Run the installation commands above

## 🚨 If You Still Get Errors

### Manual Installation Steps:

1. **Frontend Dependencies:**
   ```bash
   # In root directory
   npm install react react-dom @types/react @types/react-dom
   npm install vite @vitejs/plugin-react-swc
   npm install tailwindcss postcss autoprefixer
   npm install @radix-ui/react-accordion @radix-ui/react-alert-dialog
   # ... (all other dependencies will be installed automatically)
   ```

2. **Backend Dependencies:**
   ```bash
   # In backend directory
   npm install express mongoose cors dotenv
   npm install helmet morgan express-rate-limit
   npm install nodemon --save-dev
   ```

## ✅ Verify Installation

1. **Test Backend:**
   ```bash
   cd backend
   npm run dev
   ```
   Should show: "🚀 Server running on http://localhost:5000"

2. **Test Frontend:**
   ```bash
   # In root directory
   npm run dev
   ```
   Should show: "Local: http://localhost:3000/"

## 🎯 Quick Test

Once both servers are running:

1. Open http://localhost:3000 (Frontend)
2. Open http://localhost:5000/api/health (Backend Health Check)

Both should work without errors!

## 📞 Need Help?

If you're still having issues:
1. Make sure Node.js is installed (version 16+)
2. Try using Command Prompt instead of PowerShell
3. Check that all files are in the correct directories
4. Contact: m.chunawala@somaiya.edu
