# SLDAS Backend - Setup Instructions

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create .env File
Copy the `.env.example` file to `.env` and update values:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```
MONGODB_URI=mongodb://localhost:27017/sldas
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

### 4. Run the Server
```bash
npm run dev
```

The backend server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Admin (Protected)
- `GET /api/admin/users` - List all users
- `GET /api/admin/users/role/:role` - Get users by role
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/courses` - List all courses
- `POST /api/admin/courses` - Create course
- `GET /api/admin/analytics` - System analytics

### Faculty (Protected)
- `POST /api/faculty/assessments` - Create assessment
- `GET /api/faculty/assessments` - List faculty assessments
- `PUT /api/faculty/assessments/:id` - Update assessment
- `POST /api/faculty/assessments/:id/publish` - Publish assessment
- `POST /api/faculty/assessments/:assessmentId/questions` - Add question
- `GET /api/faculty/assessments/:assessmentId/submissions` - Get submissions
- `PUT /api/faculty/results/:resultId/grade` - Grade submission

### Student (Protected)
- `GET /api/student/assessments` - List available assessments
- `GET /api/student/assessments/:assessmentId/questions` - Get assessment questions
- `POST /api/student/assessments/:assessmentId/submit` - Submit assessment
- `GET /api/student/results` - List student results
- `GET /api/student/results/:resultId` - Get result with analysis
- `GET /api/student/dashboard` - Dashboard data
- `GET /api/student/performance-summary` - Performance summary

## Database Models

### User
- name, email, password (hashed)
- role (Admin, Faculty, Student)
- enrolledCourses
- isActive

### Course
- name, code (unique)
- description
- faculty (reference to User)
- students (array of User references)
- semester

### Assessment
- title, description
- course, faculty
- questions (array of Question references)
- totalMarks
- scheduledDate, deadlineDate
- duration (in minutes)
- status (Draft, Published, Closed)

### Question
- assessment
- questionText
- questionType (MCQ, ShortAnswer, Essay)
- cognitiveLevel (Remember, Understand, Apply, Analyze, Evaluate, Create)
- maxMarks
- options (for MCQ)
- correctAnswer, modelAnswer
- difficulty (Easy, Medium, Hard)

### Result
- assessment, student
- answers (array with question, studentAnswer, marksObtained, feedback)
- totalMarksObtained
- percentage
- learningDepthAnalysis (perLevel scores, overallDepthScore, strengths, weaknesses)
- status (Submitted, Graded, Pending)

## Testing the API

You can test the API using Postman or Thunder Client:

1. Register a user
2. Login and copy the token
3. Add Authorization header: `Bearer <token>`
4. Make requests to the endpoints

## Troubleshooting

- **MongoDB Connection Error**: Ensure MongoDB is running and URI is correct
- **Token Expired**: Refresh by logging in again
- **CORS Error**: Check FRONTEND_URL in .env
- **Port Already in Use**: Change PORT in .env or stop other processes

## Production Deployment

1. Change `NODE_ENV` to `production`
2. Update `MONGODB_URI` to production database
3. Set strong `JWT_SECRET`
4. Enable HTTPS
5. Configure CORS properly
6. Use environment-specific error logging
