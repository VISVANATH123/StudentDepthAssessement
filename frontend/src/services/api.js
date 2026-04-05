import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/me')
};

// Admin APIs
export const adminAPI = {
  getAllUsers: () => api.get('/admin/users'),
  getUsersByRole: (role) => api.get(`/admin/users/role/${role}`),
  updateUser: (id, data) => api.put(`/admin/users/${id}`, data),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getAllCourses: () => api.get('/admin/courses'),
  createCourse: (data) => api.post('/admin/courses', data),
  updateCourse: (id, data) => api.put(`/admin/courses/${id}`, data),
  deleteCourse: (id) => api.delete(`/admin/courses/${id}`),
  getSystemAnalytics: () => api.get('/admin/analytics')
};

// Faculty APIs
export const facultyAPI = {
  createAssessment: (data) => api.post('/faculty/assessments', data),
  getFacultyAssessments: () => api.get('/faculty/assessments'),
  updateAssessment: (id, data) => api.put(`/faculty/assessments/${id}`, data),
  publishAssessment: (id) => api.post(`/faculty/assessments/${id}/publish`),
  addQuestion: (assessmentId, data) => api.post(`/faculty/assessments/${assessmentId}/questions`, data),
  getQuestion: (questionId) => api.get(`/faculty/questions/${questionId}`),
  deleteQuestion: (questionId) => api.delete(`/faculty/questions/${questionId}`),
  getAssessmentSubmissions: (assessmentId) => api.get(`/faculty/assessments/${assessmentId}/submissions`),
  gradeSubmission: (resultId, data) => api.put(`/faculty/results/${resultId}/grade`, data)
};

// Student APIs
export const studentAPI = {
  getAvailableAssessments: () => api.get('/student/assessments'),
  getAssessmentQuestions: (assessmentId) => api.get(`/student/assessments/${assessmentId}/questions`),
  submitAssessment: (assessmentId, data) => api.post(`/student/assessments/${assessmentId}/submit`, data),
  getStudentResults: () => api.get('/student/results'),
  getResultWithAnalysis: (resultId) => api.get(`/student/results/${resultId}`),
  getDashboardData: () => api.get('/student/dashboard'),
  enrollCourse: (courseId) => api.post(`/student/enroll/${courseId}`),
  getPerformanceSummary: () => api.get('/student/performance-summary')
};

export const analyticsAPI = {
  getStudentAnalytics: (studentId) => api.get(`/analytics/student/${studentId}`)
};

export default api;
