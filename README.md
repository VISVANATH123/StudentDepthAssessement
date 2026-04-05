# Student Learning Depth Assessment System (SLDAS)

## 🎯 Overview

SLDAS is a production-ready **Full-Stack MERN Web Application** that evaluates and analyzes the depth of student learning using cognitive-level-based assessment instead of just marks.

The system goes beyond traditional grading by analyzing performance across six cognitive levels based on Bloom's Taxonomy (Remember, Understand, Apply, Analyze, Evaluate, Create), providing comprehensive insights into student learning.

## ✨ Key Features

### 1. **Cognitive-Level Based Assessment**
- Assignments linked to cognitive levels instead of just marks
- Analyzes learning depth across Bloom's taxonomy
- Identifies strengths and weaknesses in specific cognitive areas

### 2. **Role-Based Access Control**
- **Admin**: Manage users, courses, and view system analytics
- **Faculty**: Create assessments, grade submissions, provide feedback
- **Student**: Attempt assessments, view results with deep analysis

### 3. **Comprehensive Analytics**
- Per-level performance tracking
- Overall learning depth scores
- Class-wide analytics and performance distribution
- Progress tracking over time

### 4. **Intuitive User Interfaces**
- Modern, responsive design with Tailwind CSS
- Separate dashboards for each role
- Interactive charts using Chart.js
- Mobile-friendly layout

### 5. **Secure Backend**
- JWT authentication with bcrypt password hashing
- Role-based middleware for authorization
- Input validation and error handling
- MongoDB for scalable data storage

## 🛠 Technology Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React, React Router, Tailwind CSS, Chart.js, Axios |
| **Backend** | Node.js, Express.js, MongoDB, Mongoose |
| **Authentication** | JWT, bcryptjs |
| **Database** | MongoDB (NoSQL) |
| **API** | RESTful |

## 📁 Project Structure

```
project-root/
├── backend/                    # Node.js + Express Backend
│   ├── models/                # MongoDB Schemas
│   ├── controllers/           # Business Logic
│   ├── routes/                # API Endpoints
│   ├── middleware/            # Auth & Error Handling
│   ├── config/                # Database Config
│   ├── utils/                 # Utilities & Learning Depth Logic
│   ├── server.js              # Entry Point
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── frontend/                  # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/        # Reusable UI Components
│   │   ├── pages/             # Page Components
│   │   ├── context/           # Auth Context
│   │   ├── services/          # API Client
│   │   ├── layouts/           # Layout Components
│   │   ├── utils/             # Constants & Helpers
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── README.md
│
├── API_DOCUMENTATION.md       # API Endpoints Reference
├── LEARNING_DEPTH_LOGIC.md    # Learning Depth Algorithm
└── README.md                  # This File
```

## 🚀 Quick Start

### Prerequisites
- Node.js v16+ and npm
- MongoDB (local or Atlas)
- Git

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB URI and settings
# MONGODB_URI=mongodb://localhost:27017/sldas

# Start backend server
npm run dev

# Backend will run on http://localhost:5000
```

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start frontend development server
npm start

# Frontend will open on http://localhost:3000
```

### 3. Demo Credentials

```
Admin Login:
Email: admin@sldas.com
Password: password123

Faculty Login:
Email: faculty@sldas.com
Password: password123

Student Login:
Email: student@sldas.com
Password: password123
```

## 📚 Complete Setup Instructions

### Backend Setup Details

```bash
# 1. Install Node dependencies
npm install

# 2. Configure environment variables
# Copy .env.example to .env
cp .env.example .env

# Edit .env file:
MONGODB_URI=mongodb://localhost:27017/sldas
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key_change_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000

# 3. Ensure MongoDB is running
# For local MongoDB: mongod
# For MongoDB Atlas: Use cloud connection string

# 4. Start the server
npm run dev

# You should see:
# ✅ SLDAS Backend Server Running
# 🚀 Server: http://localhost:5000
# 🔧 Mode: development
```

### Frontend Setup Details

```bash
# 1. Install React dependencies
npm install

# 2. Optional: Create .env file
# REACT_APP_API_URL=http://localhost:5000/api

# 3. Start development server
npm start

# Browser will automatically open http://localhost:3000
# Hot reload is enabled for development
```

## 🎓 Learning Depth Analysis Explanation

### How It Works

1. **Question Classification**: Each question is assigned a cognitive level
2. **Student Response**: Student attempts the assessment
3. **Grading**: Teacher grades responses and assigns marks
4. **Analysis**: System calculates performance per cognitive level
5. **Insights**: System provides learning depth score and recommendations

### Cognitive Levels

| Level | Definition | Weight | Example |
|-------|-----------|--------|---------|
| **Remember** | Recall facts | 10% | "What is X?" |
| **Understand** | Comprehension | 15% | "Explain how..." |
| **Apply** | Use in new context | 20% | "Solve using..." |
| **Analyze** | See relationships | 20% | "Compare and..." |
| **Evaluate** | Make judgments | 20% | "Critique..." |
| **Create** | Create something new | 15% | "Design..." |

### Sample Output

```
Assessment Score: 72%

Learning Depth Analysis:
- Remember: 83% (Strength)
- Understand: 75% (Strength)
- Apply: 78% (Strength)
- Analyze: 50% (Balanced)
- Evaluate: 50% (Balanced)
- Create: 60% (Balanced)

Overall Depth Score: 65/100

Recommendation: Good progress. Focus on higher-order thinking skills (Evaluate, Create).
```

## 🔐 Security Features

- ✅ JWT token-based authentication
- ✅ Bcrypt password hashing
- ✅ Role-based access control (RBAC)
- ✅ Input validation on all endpoints
- ✅ Secure password requirements
- ✅ CORS configuration
- ✅ Error handling without sensitive data exposure

## 📊 API Architecture

### Endpoints Organized by Role

**Authentication** (3 endpoints)
- Register, Login, Get Current User

**Admin** (7 endpoints)
- User management, Course management, System analytics

**Faculty** (7 endpoints)
- Assessment creation, Question management, Grading, Analytics

**Student** (7 endpoints)
- View assessments, Submit answers, View results, Get analysis

**Total: 24 RESTful API endpoints**

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete details.

## 🎨 Frontend Features

### Responsive Design
- Mobile-first approach
- Works on mobile, tablet, desktop
- Touch-friendly interface
- Adaptive layouts

### Dashboard Components
- **Admin Dashboard**: System statistics, user management, course management
- **Faculty Dashboard**: Assessment creation, submission review, grading
- **Student Dashboard**: Available assessments, results, analytics, performance

### Visualizations
- Cognitive level performance charts
- Progress over time graphs
- Class performance distribution
- Student comparison analytics

## 🧪 Testing the System

### Manual Testing Flow

1. **Register** as Student or Faculty
2. **Login** with credentials
3. **Faculty**: Create assessment → Add questions with cognitive levels → Publish
4. **Student**: Attempt assessment → Answer questions → Submit
5. **Faculty**: Grade submissions → See learning depth analysis
6. **Student**: View detailed results → See recommendations

### Test Data

Faculty can create sample assessments:
- 6 questions @ 1 level each
- Mix of MCQ, short answer, essay
- Varying difficulty levels

## 📈 Database Models

### 5 Core Collections

1. **Users**: Students, Faculty, Admins
2. **Courses**: Course metadata with faculty & students
3. **Assessments**: Quiz/test definitions with questions
4. **Questions**: Individual questions with cognitive levels
5. **Results**: Student submissions with grades & analysis

## 🚀 Deployment

### Backend Deployment (Heroku, Railway, Render)
```bash
# Set production environment variables
NODE_ENV=production
MONGODB_URI=production_mongodb_uri
JWT_SECRET=strong_secret_key

# Deploy (varies by platform)
git push heroku main
```

### Frontend Deployment (Vercel, Netlify)
```bash
# Build for production
npm run build

# Deploy build directory
# (Varies by platform)
```

## 📖 Documentation

- **[Backend Setup](./backend/README.md)**: Backend installation & configuration
- **[Frontend Setup](./frontend/README.md)**: Frontend installation & usage
- **[API Documentation](./API_DOCUMENTATION.md)**: Complete API reference
- **[Learning Depth Logic](./LEARNING_DEPTH_LOGIC.md)**: Algorithm explanation

## 🐛 Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Check URI and ensure MongoDB is running |
| CORS errors | Verify FRONTEND_URL in backend .env |
| Blank frontend | Ensure backend is running on port 5000 |
| Login fails | Check credentials, ensure user exists |
| Port already in use | Change PORT in .env or kill process |

## 🤝 Contributing

Future enhancements could include:
- Machine learning for predictive analytics
- Adaptive question generation
- Mobile app (React Native)
- Email notifications
- Real-time collaboration features
- Advanced analytics dashboard

## 📝 License

This project is educational and open for modification.

## 👨‍💻 Development Notes

### Best Practices Followed
- Clean, modular code architecture
- Separation of concerns (MVC pattern)
- DRY principle implementation
- Error handling throughout
- Responsive UI components
- Production-ready security

### Performance Considerations
- Efficient database queries
- Optimized React rendering
- API response caching potential
- Lazy loading of components
- Progressive enhancement

## 🎯 Next Steps

1. Setup and run both backend and frontend
2. Create sample data and test workflows
3. Review Learning Depth Logic documentation
4. Explore API endpoints
5. Customize for your institution
6. Deploy to production

## 📞 Support

For issues or questions:
1. Check the relevant README.md files
2. Review API_DOCUMENTATION.md
3. Check browser console for errors
4. Verify backend is running
5. Check MongoDB connection

---

**Built with ❤️ for Educational Assessment**

**Production Ready | Fully Functional | Scalable Architecture**
