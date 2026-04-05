import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import roleMiddleware from '../middleware/roleMiddleware.js';
import {
  getAllUsers,
  getUsersByRole,
  updateUser,
  deleteUser,
  getAllCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  getSystemAnalytics
} from '../controllers/adminController.js';

const router = express.Router();

// Protect all admin routes
router.use(authMiddleware);
router.use(roleMiddleware('Admin'));

// User management
router.get('/users', getAllUsers);
router.get('/users/role/:role', getUsersByRole);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

// Course management
router.get('/courses', getAllCourses);
router.post('/courses', createCourse);
router.put('/courses/:id', updateCourse);
router.delete('/courses/:id', deleteCourse);

// Analytics
router.get('/analytics', getSystemAnalytics);

export default router;
