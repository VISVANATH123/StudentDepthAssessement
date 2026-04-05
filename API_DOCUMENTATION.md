# SLDAS API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### 1. Register User
- **URL**: `/auth/register`
- **Method**: `POST`
- **Auth**: Not required

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "Student"
}
```

**Success Response (201)**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "Student"
    }
  }
}
```

---

### 2. Login User
- **URL**: `/auth/login`
- **Method**: `POST`
- **Auth**: Not required

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200)**:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "Student"
    }
  }
}
```

---

### 3. Get Current User
- **URL**: `/auth/me`
- **Method**: `GET`
- **Auth**: Required

**Success Response (200)**:
```json
{
  "success": true,
  "message": "User retrieved successfully",
  "data": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Student",
    "enrolledCourses": [],
    "isActive": true
  }
}
```

---

## Admin Endpoints

All admin endpoints require `Authorization: Admin` role

### 4. Get All Users
- **URL**: `/admin/users`
- **Method**: `GET`
- **Auth**: Required (Admin)

**Success Response (200)**:
```json
{
  "success": true,
  "message": "Users retrieved",
  "data": [
    {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "Student",
      "isActive": true
    }
  ]
}
```

---

### 5. Get Users by Role
- **URL**: `/admin/users/role/:role`
- **Method**: `GET`
- **Auth**: Required (Admin)
- **Parameters**: `role` - Admin, Faculty, or Student

---

### 6. Update User
- **URL**: `/admin/users/:id`
- **Method**: `PUT`
- **Auth**: Required (Admin)

**Request Body**:
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "role": "Faculty",
  "isActive": true
}
```

---

### 7. Delete User
- **URL**: `/admin/users/:id`
- **Method**: `DELETE`
- **Auth**: Required (Admin)

---

### 8. Get All Courses
- **URL**: `/admin/courses`
- **Method**: `GET`
- **Auth**: Required (Admin)

---

### 9. Create Course
- **URL**: `/admin/courses`
- **Method**: `POST`
- **Auth**: Required (Admin)

**Request Body**:
```json
{
  "name": "Data Science 101",
  "code": "DS101",
  "description": "Introduction to Data Science",
  "faculty": "faculty_id",
  "semester": "Fall 2024"
}
```

---

### 10. Update Course
- **URL**: `/admin/courses/:id`
- **Method**: `PUT`
- **Auth**: Required (Admin)

---

### 11. Delete Course
- **URL**: `/admin/courses/:id`
- **Method**: `DELETE`
- **Auth**: Required (Admin)

---

### 12. Get System Analytics
- **URL**: `/admin/analytics`
- **Method**: `GET`
- **Auth**: Required (Admin)

**Response**:
```json
{
  "success": true,
  "data": {
    "totalUsers": 50,
    "totalCourses": 5,
    "totalResults": 120,
    "usersByRole": [
      { "_id": "Student", "count": 40 },
      { "_id": "Faculty", "count": 8 }
    ],
    "classAnalytics": {
      "averageDepthScore": 65,
      "averagePercentage": 72
    }
  }
}
```

---

## Faculty Endpoints

All faculty endpoints require `Authorization: Faculty` role

### 13. Create Assessment
- **URL**: `/faculty/assessments`
- **Method**: `POST`
- **Auth**: Required (Faculty)

**Request Body**:
```json
{
  "title": "Midterm Exam",
  "description": "First assessment",
  "course": "course_id",
  "totalMarks": 100,
  "duration": 60,
  "scheduledDate": "2024-10-15"
}
```

---

### 14. Get Faculty Assessments
- **URL**: `/faculty/assessments`
- **Method**: `GET`
- **Auth**: Required (Faculty)

---

### 15. Update Assessment
- **URL**: `/faculty/assessments/:id`
- **Method**: `PUT`
- **Auth**: Required (Faculty)

---

### 16. Publish Assessment
- **URL**: `/faculty/assessments/:id/publish`
- **Method**: `POST`
- **Auth**: Required (Faculty)

---

### 17. Add Question to Assessment
- **URL**: `/faculty/assessments/:assessmentId/questions`
- **Method**: `POST`
- **Auth**: Required (Faculty)

**Request Body**:
```json
{
  "questionText": "What is machine learning?",
  "questionType": "Essay",
  "cognitiveLevel": "Understand",
  "maxMarks": 5,
  "difficulty": "Medium",
  "modelAnswer": "Machine learning is a subset of AI..."
}
```

For MCQ:
```json
{
  "questionText": "Which is correct?",
  "questionType": "MCQ",
  "cognitiveLevel": "Remember",
  "maxMarks": 1,
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctAnswer": "Option B"
}
```

---

### 18. Get Assessment Submissions
- **URL**: `/faculty/assessments/:assessmentId/submissions`
- **Method**: `GET`
- **Auth**: Required (Faculty)

---

### 19. Grade Submission
- **URL**: `/faculty/results/:resultId/grade`
- **Method**: `PUT`
- **Auth**: Required (Faculty)

**Request Body**:
```json
{
  "answers": [
    {
      "marksObtained": 4,
      "feedback": "Good explanation"
    },
    {
      "marksObtained": 1,
      "feedback": "Correct answer"
    }
  ]
}
```

**Response includes**:
- Marks per cognitive level
- Overall learning depth score
- Strengths and weaknesses
- Recommendations

---

## Student Endpoints

All student endpoints require `Authorization: Student` role

### 20. Get Available Assessments
- **URL**: `/student/assessments`
- **Method**: `GET`
- **Auth**: Required (Student)

---

### 21. Get Assessment Questions
- **URL**: `/student/assessments/:assessmentId/questions`
- **Method**: `GET`
- **Auth**: Required (Student)

**Note**: Correct answers are not returned to students

---

### 22. Submit Assessment
- **URL**: `/student/assessments/:assessmentId/submit`
- **Method**: `POST`
- **Auth**: Required (Student)

**Request Body**:
```json
{
  "answers": [
    "Student answer 1",
    "Student answer 2",
    "Student answer 3"
  ]
}
```

---

### 23. Get Student Results
- **URL**: `/student/results`
- **Method**: `GET`
- **Auth**: Required (Student)

---

### 24. Get Result with Analysis
- **URL**: `/student/results/:resultId`
- **Method**: `GET`
- **Auth**: Required (Student)

**Response**:
```json
{
  "success": true,
  "data": {
    "_id": "result_id",
    "totalMarksObtained": 72,
    "percentage": 72,
    "learningDepthAnalysis": {
      "perLevel": {
        "Remember": { "obtained": 5, "maximum": 6, "percentage": 83 },
        "Understand": { "obtained": 3, "maximum": 4, "percentage": 75 },
        "Apply": { "obtained": 7, "maximum": 9, "percentage": 78 },
        "Analyze": { "obtained": 2, "maximum": 4, "percentage": 50 },
        "Evaluate": { "obtained": 1, "maximum": 2, "percentage": 50 },
        "Create": { "obtained": 1, "maximum": 2, "percentage": 50 }
      },
      "overallDepthScore": 65,
      "strengths": ["Remember", "Understand", "Apply"],
      "weaknesses": []
    },
    "recommendations": [
      "Strong understanding in: Remember, Understand, Apply",
      "Good progress. Focus on weak areas if any."
    ]
  }
}
```

---

### 25. Get Dashboard Data
- **URL**: `/student/dashboard`
- **Method**: `GET`
- **Auth**: Required (Student)

---

### 26. Get Performance Summary
- **URL**: `/student/performance-summary`
- **Method**: `GET`
- **Auth**: Required (Student)

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation failed"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied. Required role: Faculty"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## Response Format

All API responses follow this format:
```json
{
  "success": true/false,
  "message": "Description",
  "data": { /* response data */ }
}
```

---

## Rate Limiting

Current version has no rate limiting. Recommended for production:
- 100 requests per minute for authentication
- 1000 requests per minute for other endpoints

---

## CORS Configuration

Requests from `http://localhost:3000` are allowed by default. Update `FRONTEND_URL` in `.env` for production.

---

## Testing with cURL

Example: Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student@sldas.com","password":"password123"}'
```

Example: With Authorization
```bash
curl -X GET http://localhost:5000/api/student/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN"
```
