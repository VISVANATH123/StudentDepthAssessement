import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import roleMiddleware from '../middleware/roleMiddleware.js';
import {
  createAssessment,
  addQuestion,
  getFacultyAssessments,
  updateAssessment,
  getAssessmentSubmissions,
  gradeSubmission,
  getQuestion,
  deleteQuestion,
  publishAssessment
} from '../controllers/facultyController.js';

const router = express.Router();

// Protect all faculty routes
router.use(authMiddleware);
router.use(roleMiddleware('Faculty', 'Admin'));

// Assessment management
router.post('/assessments', createAssessment);
router.get('/assessments', getFacultyAssessments);
router.put('/assessments/:id', updateAssessment);
router.post('/assessments/:id/publish', publishAssessment);

// Question management
router.post('/assessments/:assessmentId/questions', addQuestion);
router.get('/questions/:questionId', getQuestion);
router.delete('/questions/:questionId', deleteQuestion);

// Grading
router.get('/assessments/:assessmentId/submissions', getAssessmentSubmissions);
router.put('/results/:resultId/grade', gradeSubmission);

export default router;
