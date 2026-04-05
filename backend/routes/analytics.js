import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import roleMiddleware from '../middleware/roleMiddleware.js';
import { getStudentAnalytics } from '../controllers/analyticsController.js';

const router = express.Router();

router.use(authMiddleware);
router.get('/student/:id', roleMiddleware('Student', 'Faculty', 'Admin'), getStudentAnalytics);

export default router;
