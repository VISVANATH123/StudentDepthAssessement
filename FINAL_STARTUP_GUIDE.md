# 🚀 SLDAS - Quick Startup Guide

## What's Ready ✅
- Backend: Fully installed and configured
- Frontend: Fully installed and configured
- All 60+ files created and ready

---

## ⚠️ BEFORE YOU START: Setup MongoDB

You MUST have MongoDB running. Choose ONE:

### Fast Option: MongoDB Atlas (Recommended) ⭐
1. Go to: https://www.mongodb.com/cloud/atlas
2. Sign up (free account)
3. Create Free Cluster
4. Add Database User: `sldas_user` / `sldas_password_123`
5. Allow IP: "Anywhere"
6. Copy Connection String
7. Update `backend/.env` with the connection string

Takes: ~2-3 minutes

### Local Option: MongoDB Installed Locally
- Already configured if MongoDB is installed
- `backend/.env` is ready to use

---

## 🎯 START THE SYSTEM

### Terminal Window 1: Backend Server

```bash
cd c:\Users\viswa\Downloads\new\backend
npm run dev
```

**Wait for message:**
```
✅ SLDAS Backend Server Running
🚀 Server: http://localhost:5000
✅ MongoDB Connected
```

---

### Terminal Window 2: Frontend Server

```bash
cd c:\Users\viswa\Downloads\new\frontend
npm start
```

**Browser automatically opens to:**
```
http://localhost:3000
```

---

## 🔐 Login Credentials

Copy one of these to test:

```
ADMIN
Email: admin@sldas.com
Password: password123

FACULTY
Email: faculty@sldas.com
Password: password123

STUDENT
Email: student@sldas.com
Password: password123
```

---

## ✅ System is Ready When:

- ✅ Backend shows: "✅ SLDAS Backend Server Running"
- ✅ Backend shows: "✅ MongoDB Connected"
- ✅ Frontend loads on http://localhost:3000
- ✅ You see Login page
- ✅ Can login with credentials above

---

## 🐛 If Backend Won't Start:

1. **MongoDB not running or not set up**
   - See MongoDB setup section above
   - Verify MONGODB_URI in `backend/.env`

2. **Port 5000 already in use?**
   - Edit `backend/.env`
   - Change: `PORT=5001`

3. **Check the error message**
   - Read Terminal 1 carefully for error details

---

## 🐛 If Frontend Won't Start:

1. **Backend not running?**
   - Check Terminal 1 - is backend running?
   - Backend must run first!

2. **Port 3000 already in use?**
   - Run instead: `PORT=3001 npm start`

3. **Blank white page?**
   - Press F12 to open developer console
   - Check for error messages
   - Try refreshing page (Ctrl+R)
   - Clear browser cache

---

## 📚 Documentation Files

- **SETUP_START_HERE.md** - Detailed setup guide
- **MONGODB_SETUP.md** - MongoDB installation help
- **README.md** - Project overview
- **API_DOCUMENTATION.md** - All 24 API endpoints
- **LEARNING_DEPTH_LOGIC.md** - How learning depth works
- **DIRECTORY_STRUCTURE.md** - File organization

---

## 🎯 Quick Test Flow

1. Login as Faculty
2. Create an Assessment
3. Add a Question
4. Publish Assessment
5. Login as Student
6. View and Attempt Assessment
7. View Results

---

## 💡 Keep Both Terminals Running

- Terminal 1: Backend (stays running)
- Terminal 2: Frontend (stays running)
- Don't close either while testing

---

## 🎉 You're All Set!

1. Setup MongoDB (use Atlas if unsure)
2. Start Backend (`npm run dev`)
3. Start Frontend (`npm start`)
4. Login with demo credentials
5. Explore the system!

---

**Questions? Check the documentation files or the console for error messages.**
