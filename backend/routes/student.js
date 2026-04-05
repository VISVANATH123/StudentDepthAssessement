import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import roleMiddleware from '../middleware/roleMiddleware.js';
import {
  getAvailableAssessments,
  getAssessmentQuestions,
  submitAssessment,
  getStudentResults,
  getResultWithAnalysis,
  getDashboardData,
  enrollCourse,
  getPerformanceSummary
} from '../controllers/studentController.js';

const router = express.Router();

// Protect all student routes
router.use(authMiddleware);
router.use(roleMiddleware('Student', 'Admin'));

// Assessment
router.get('/assessments', getAvailableAssessments);
router.get('/assessments/:assessmentId/questions', getAssessmentQuestions);
router.post('/assessments/:assessmentId/submit', submitAssessment);

// Results
router.get('/results', getStudentResults);
router.get('/results/:resultId', getResultWithAnalysis);
router.get('/performance-summary', getPerformanceSummary);

// Dashboard
router.get('/dashboard', getDashboardData);

// Enrollment
router.post('/enroll/:courseId', enrollCourse);

export default router;
