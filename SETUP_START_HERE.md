# SLDAS Setup - Getting Started RIGHT NOW ✅

## ✅ What's Done
- Backend dependencies installed ✅
- Frontend dependencies installed ✅
- Environment files created ✅

## 🚀 NEXT: Setup MongoDB

MongoDB is required to run the system. Choose ONE option:

### Option 1: MongoDB Atlas (Cloud) ⭐ RECOMMENDED - 2 minutes
**Easiest! Free forever, no installation needed**

1. Go to: https://www.mongodb.com/cloud/atlas
2. Click "Sign Up with Email"
3. Fill in details, verify email
4. Create Free Cluster:
   - Click "Create Deployment"
   - Select "FREE" tier
   - Choose nearest region
   - Click "Create"
5. In "Database Access" tab:
   - Click "Add New Database User"
   - Username: `sldas_user`
   - Password: `sldas_password_123`
   - Click "Add User"
6. In "Network Access" tab:
   - Click "Add IP Address"
   - Select "Allow Access from Anywhere"
   - Click "Confirm"
7. Back to "Databases" → Click "Connect" on cluster
   - Select "Drivers"
   - Copy connection string
   - Should look like: `mongodb+srv://sldas_user:sldas_password_123@...mongodb.net/sldas?retryWrites=true&w=majority`

8. Edit `backend/.env` and replace:
   ```
   MONGODB_URI=mongodb+srv://sldas_user:sldas_password_123@your-cluster-name.mongodb.net/sldas?retryWrites=true&w=majority
   ```

**Then jump to "Run the System" section below**

---

### Option 2: MongoDB Local (Windows) - 5 minutes

1. Download: https://www.mongodb.com/try/download/community
2. Run the installer (choose default options)
3. MongoDB automatically starts as a service
4. Edit `backend/.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/sldas
   ```

**Then jump to "Run the System" section below**

---

### Option 3: MongoDB Local (macOS) - 5 minutes

```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community
```

Edit `backend/.env`:
```
MONGODB_URI=mongodb://localhost:27017/sldas
```

**Then jump to "Run the System" section below**

---

## 🚀 RUN THE SYSTEM

### Terminal 1: Start Backend

```bash
cd backend
npm run dev
```

Wait for this message:
```
✅ SLDAS Backend Server Running
🚀 Server: http://localhost:5000
🔧 Mode: development
```

### Terminal 2: Start Frontend

```bash
cd frontend
npm start
```

Browser automatically opens: http://localhost:3000

---

## 🔑 Login with Demo Accounts

### Admin Account:
```
Email: admin@sldas.com
Password: password123
```

### Faculty Account:
```
Email: faculty@sldas.com
Password: password123
```

### Student Account:
```
Email: student@sldas.com
Password: password123
```

---

## ✅ You Should See

✅ Backend: `Server running on port 5000`
✅ Backend: `✅ MongoDB Connected`
✅ Frontend: http://localhost:3000 opens
✅ Frontend: Login page appears
✅ Can login with demo credentials

---

## 🐛 Troubleshooting

### Backend won't start / MongoDB error?
**Solution:**
1. Make sure you set up MongoDB (Atlas or Local)
2. Make sure `.env` has correct MONGODB_URI
3. Check if MONGODB_URI is correct (copy from Atlas)

### Frontend shows blank/error?
**Solution:**
1. Make sure backend is running (check Terminal 1)
2. Open browser console (F12) - check for errors
3. Try refreshing (Ctrl+R)
4. Clear browser cache

### Port already in use?
**Solution:**
- Backend: Change PORT in `.env` to 5001
- Frontend: Change port by running: `PORT=3001 npm start`

---

## 📝 Next Steps

1. **Setup MongoDB** (choose one option above)
2. **Start Backend**: `npm run dev` in terminal 1
3. **Start Frontend**: `npm start` in terminal 2
4. **Login** with demo credentials above
5. **Explore the system**!

---

## 🎓 Quick Demo Flow

### As Faculty:
1. Login with faculty@sldas.com
2. Click "Create Assessment"
3. Add title, marks (100), duration (60)
4. Create → view dashboard

### As Student:
1. Login with student@sldas.com
2. View dashboard
3. (Faculty would create and publish assessment first)

### As Admin:
1. Login with admin@sldas.com
2. View system statistics
3. View users and courses

---

## 📚 Documentation

- **MongoDB Setup**: See MONGODB_SETUP.md
- **API Reference**: See API_DOCUMENTATION.md
- **Full Setup**: See backend/README.md and frontend/README.md
- **Quick Start**: See QUICK_START.md

---

## ✨ Important Notes

- **MongoDB Atlas**: Free forever for small projects
- **Both terminals needed**: Keep both running while testing
- **Demo data**: Uses test credentials (change in production)
- **Port 5000 & 3000**: Backend and Frontend use these ports

---

**Ready to start? Follow the steps above! 🚀**
