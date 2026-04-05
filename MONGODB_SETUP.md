# MongoDB Setup Guide for SLDAS

## Quick Setup - MongoDB Atlas (Free Cloud) ⭐ RECOMMENDED

### Step 1: Create Free Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Sign Up" (or "Try Free")
3. Create account with email
4. Verify email

### Step 2: Create Free Cluster
1. After login, click "Create Deployment"
2. Select "Free" tier
3. Choose region closest to you
4. Click "Create Cluster"
5. Wait for cluster to be created (2-3 minutes)

### Step 3: Create Database User
1. In Atlas dashboard, click "Database Access"
2. Click "Add New Database User"
3. Create username: `sldas_user`
4. Create password: `sldas_password_123`
5. Select "Built-in Role: Read and write to any database"
6. Click "Add User"

### Step 4: Get Connection String
1. Click "Database Deployments" or "Clusters"
2. Click "Connect" on your cluster
3. Select "Drivers"
4. Copy the connection string
5. It looks like: `mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority`

### Step 5: Update .env File
Replace MONGODB_URI in `/backend/.env`:

```
MONGODB_URI=mongodb+srv://sldas_user:sldas_password_123@your-cluster.mongodb.net/sldas?retryWrites=true&w=majority
```

### Step 6: Whitelist Your IP (Important!)
1. In Atlas, click "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

---

## Alternative: Install MongoDB Locally

### Windows
1. Download from: https://www.mongodb.com/try/download/community
2. Run installer (MSI)
3. Select "Install MongoDB as a Service"
4. Complete installation
5. MongoDB starts automatically

### macOS
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Linux (Ubuntu)
```bash
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

---

## Test MongoDB Connection

After setting up MongoDB, update your `.env` with the connection string and run:

```bash
cd backend
npm run dev
```

You should see:
```
✅ MongoDB Connected: ...
🚀 Server: http://localhost:5000
```

---

## Recommended: Use MongoDB Atlas

MongoDB Atlas is:
- ✅ Free forever for small databases
- ✅ No installation needed
- ✅ Cloud-hosted (access from anywhere)
- ✅ Automatic backups
- ✅ Great for development & testing

---

**Next: Set up MongoDB Atlas and then run the backend!**
