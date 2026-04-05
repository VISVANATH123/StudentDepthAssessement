import User from '../models/User.js';
import Course from '../models/Course.js';
import Result from '../models/Result.js';
import { calculateClassAnalytics } from '../utils/learningDepth.js';

// Get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json({
      success: true,
      message: 'Users retrieved',
      data: users
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get user by role
export const getUsersByRole = async (req, res) => {
  try {
    const { role } = req.params;
    if (!['Admin', 'Faculty', 'Student'].includes(role)) {
      return res.status(400).json({ success: false, message: 'Invalid role' });
    }
    const users = await User.find({ role }).select('-password');
    res.status(200).json({
      success: true,
      message: `${role}s retrieved`,
      data: users
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update user
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, role, isActive } = req.body;

    const user = await User.findByIdAndUpdate(
      id,
      { name, email, role, isActive, updatedAt: new Date() },
      { new: true }
    ).select('-password');

    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: user
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete user
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all courses
export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate('faculty', 'name email')
      .populate('students', 'name email');
    res.status(200).json({
      success: true,
      message: 'Courses retrieved',
      data: courses
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create course
export const createCourse = async (req, res) => {
  try {
    const { name, code, description, faculty, semester } = req.body;

    if (!name || !code || !faculty) {
      return res.status(400).json({ success: false, message: 'Required fields missing' });
    }

    const course = new Course({
      name,
      code,
      description,
      faculty,
      semester
    });

    await course.save();
    await course.populate('faculty', 'name email');

    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      data: course
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update course
export const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, code, description, semester } = req.body;

    const course = await Course.findByIdAndUpdate(
      id,
      { name, code, description, semester, updatedAt: new Date() },
      { new: true }
    ).populate('faculty', 'name email');

    res.status(200).json({
      success: true,
      message: 'Course updated successfully',
      data: course
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete course
export const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    await Course.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: 'Course deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get system analytics
export const getSystemAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalCourses = await Course.countDocuments();
    const totalResults = await Result.countDocuments();

    const usersByRole = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } }
    ]);

    const allResults = await Result.find().populate('learningDepthAnalysis');
    const classAnalytics = calculateClassAnalytics(allResults);

    res.status(200).json({
      success: true,
      message: 'System analytics retrieved',
      data: {
        totalUsers,
        totalCourses,
        totalResults,
        usersByRole,
        classAnalytics
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
