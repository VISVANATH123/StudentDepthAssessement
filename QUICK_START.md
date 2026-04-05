# SLDAS - Quick Start Guide

## 🏃 5-Minute Setup

### Step 1: Clone/Navigate to Project
```bash
cd project-root
```

### Step 2: Start Backend (Terminal 1)
```bash
cd backend
npm install
npm run dev
```

Wait for: `✅ SLDAS Backend Server Running` message
Backend will run on `http://localhost:5000`

### Step 3: Start Frontend (Terminal 2)
```bash
cd frontend
npm install
npm start
```

Frontend will automatically open on `http://localhost:3000`

## 🔑 First Login

Use these demo credentials:

```
Admin Account:
Email: admin@sldas.com
Password: password123

Faculty Account:
Email: faculty@sldas.com
Password: password123

Student Account:
Email: student@sldas.com
Password: password123
```

## 📋 First Time Setup Checklist

- [ ] MongoDB is running (local or Atlas)
- [ ] Backend installed and running (port 5000)
- [ ] Frontend installed and running (port 3000)
- [ ] Successfully logged in with demo account
- [ ] Can access your role's dashboard

## 🎯 What to Try First

### As Faculty:
1. Go to Faculty Dashboard
2. Click "Create Assessment"
3. Add title, marks, and duration
4. Publish assessment
5. Add questions with different cognitive levels

### As Student:
1. Go to Student Dashboard
2. Find the assessment
3. Click "Attempt"
4. Answer questions
5. Submit
6. View results after grading by faculty

### As Admin:
1. Go to Admin Dashboard
2. View system statistics
3. Manage users and courses
4. View system analytics

## 🐛 Troubleshooting

### Backend won't start?
```bash
# Check if port 5000 is free
lsof -i :5000

# Or change PORT in backend/.env
```

### Frontend shows blank page?
1. Open browser console (F12)
2. Check for errors
3. Ensure backend is running
4. Try refreshing (Ctrl+R)

### MongoDB connection error?
```bash
# Ensure MongoDB is running
mongod

# Or update MONGODB_URI in backend/.env
```

### Stuck on login?
1. Clear browser cache
2. Clear localStorage: `localStorage.clear()`
3. Try different browser
4. Check backend logs

## 📚 Documentation

- **Setup Details**: See backend/README.md and frontend/README.md
- **API Reference**: See API_DOCUMENTATION.md
- **Learning Theory**: See LEARNING_DEPTH_LOGIC.md
- **Main Overview**: See README.md

## 🚀 Production Deployment

### Before Deploying
1. Change `JWT_SECRET` in backend/.env
2. Update `MONGODB_URI` to production database
3. Set `NODE_ENV=production`
4. Update `FRONTEND_URL` to production frontend URL
5. Change `REACT_APP_API_URL` in frontend

### Deploy Backend
```bash
# Option 1: Heroku
git push heroku main

# Option 2: Railway/Render
# Follow platform-specific instructions
```

### Deploy Frontend
```bash
# Option 1: Vercel
npm install -g vercel
vercel

# Option 2: Netlify
npm run build
# Upload build/ folder to Netlify
```

## 🎓 Learning Path

1. **Understand the System**: Read main README.md
2. **Explore Architecture**: Check project structure
3. **Learn the Algorithm**: Read LEARNING_DEPTH_LOGIC.md
4. **Review APIs**: Read API_DOCUMENTATION.md
5. **Explore Code**: Review backend/controllers and frontend/pages
6. **Customize**: Modify for your needs

## 💡 Tips

- Use Postman or Thunder Client to test APIs
- Check browser DevTools for frontend errors
- Check terminal for backend errors
- Use demo credentials for initial testing
- Read code comments for implementation details

## 🔐 Security Notes

- Change JWT_SECRET in production
- Use strong MongoDB passwords
- Enable HTTPS in production
- Regularly update dependencies: `npm update`
- Monitor error logs for suspicious activity

## 📞 Getting Help

1. Check the relevant documentation
2. Review error messages in console
3. Check browser DevTools (F12)
4. Review backend logs
5. Clear cache and try again

## ✅ System Works When:

- ✅ Backend server starts without errors
- ✅ Frontend loads without errors
- ✅ Can login with demo credentials
- ✅ Dashboard loads correctly for your role
- ✅ Can see mock data or perform actions

---

**You're ready to go! 🎉**

Start exploring and customize the system for your needs.
