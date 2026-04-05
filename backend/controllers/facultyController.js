import Assessment from '../models/Assessment.js';
import Question from '../models/Question.js';
import Result from '../models/Result.js';
import Course from '../models/Course.js';
import { calculateLearningDepth, generateRecommendations } from '../utils/learningDepth.js';
import { validateQuestion, validateAssessment } from '../utils/validators.js';

// Create assessment
export const createAssessment = async (req, res) => {
  try {
    const { title, description, course, totalMarks, scheduledDate, deadlineDate, duration } = req.body;

    const errors = validateAssessment({ title, course });
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors[0] });
    }

    const assessment = new Assessment({
      title,
      description,
      course,
      faculty: req.user.id,
      totalMarks: totalMarks || 0,
      scheduledDate,
      deadlineDate,
      duration,
      status: 'Draft'
    });

    await assessment.save();
    res.status(201).json({
      success: true,
      message: 'Assessment created successfully',
      data: assessment
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add question to assessment
export const addQuestion = async (req, res) => {
  try {
    const { assessmentId } = req.params;
    const { questionText, questionType, cognitiveLevel, topic, maxMarks, options, correctAnswer, modelAnswer, difficulty } = req.body;

    const errors = validateQuestion({ questionText, cognitiveLevel, maxMarks, questionType, options });
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors[0] });
    }

    const question = new Question({
      assessment: assessmentId,
      questionText,
      questionType,
      cognitiveLevel,
      topic,
      maxMarks,
      options,
      correctAnswer,
      modelAnswer,
      difficulty: difficulty || 'Medium'
    });

    await question.save();

    // Update assessment
    const currentAssessment = await Assessment.findById(assessmentId).select('totalMarks');
    const updatedTotalMarks = Number(currentAssessment?.totalMarks || 0) + Number(maxMarks || 0);

    await Assessment.findByIdAndUpdate(
      assessmentId,
      {
        $push: { questions: question._id },
        totalMarks: updatedTotalMarks
      }
    );

    res.status(201).json({
      success: true,
      message: 'Question added successfully',
      data: question
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get faculty assessments
export const getFacultyAssessments = async (req, res) => {
  try {
    const assessments = await Assessment.find({ faculty: req.user.id })
      .populate('course', 'name code')
      .populate('questions');

    res.status(200).json({
      success: true,
      message: 'Assessments retrieved',
      data: assessments
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update assessment
export const updateAssessment = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, deadlineDate, duration } = req.body;

    const assessment = await Assessment.findByIdAndUpdate(
      id,
      { title, description, status, deadlineDate, duration, updatedAt: new Date() },
      { new: true }
    ).populate('course').populate('questions');

    res.status(200).json({
      success: true,
      message: 'Assessment updated successfully',
      data: assessment
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get assessment submissions to grade
export const getAssessmentSubmissions = async (req, res) => {
  try {
    const { assessmentId } = req.params;

    const results = await Result.find({ assessment: assessmentId })
      .populate('student', 'name email')
      .populate('assessment');

    res.status(200).json({
      success: true,
      message: 'Submissions retrieved',
      data: results
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Grade submission and calculate learning depth
export const gradeSubmission = async (req, res) => {
  try {
    const { resultId } = req.params;
    const { answers } = req.body;

    const result = await Result.findById(resultId)
      .populate({
        path: 'assessment',
        populate: { path: 'questions' }
      });

    if (!result) {
      return res.status(404).json({ success: false, message: 'Result not found' });
    }

    let totalMarksObtained = 0;
    const gradedAnswers = result.answers.map((answer, index) => {
      const gradedMarks = answers[index]?.marksObtained || 0;
      totalMarksObtained += gradedMarks;
      return {
        ...answer,
        marksObtained: gradedMarks,
        feedback: answers[index]?.feedback || ''
      };
    });

    // Calculate percentage
    const percentage = (totalMarksObtained / result.totalMarksMaximum) * 100;

    // Calculate learning depth
    const questions = result.assessment.questions;
    const learningDepthAnalysis = calculateLearningDepth(
      { answers: gradedAnswers },
      questions
    );

    // Update result
    result.answers = gradedAnswers;
    result.totalMarksObtained = totalMarksObtained;
    result.percentage = Math.round(percentage);
    result.learningDepthAnalysis = learningDepthAnalysis;
    result.status = 'Graded';
    result.gradedAt = new Date();

    await result.save();

    res.status(200).json({
      success: true,
      message: 'Submission graded successfully',
      data: result
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get question details
export const getQuestion = async (req, res) => {
  try {
    const { questionId } = req.params;
    const question = await Question.findById(questionId);

    res.status(200).json({
      success: true,
      message: 'Question retrieved',
      data: question
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete question
export const deleteQuestion = async (req, res) => {
  try {
    const { questionId } = req.params;
    const question = await Question.findById(questionId);

    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }

    // Remove from assessment
    await Assessment.findByIdAndUpdate(question.assessment, {
      $pull: { questions: questionId }
    });

    await Question.findByIdAndDelete(questionId);

    res.status(200).json({
      success: true,
      message: 'Question deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Publish assessment
export const publishAssessment = async (req, res) => {
  try {
    const { id } = req.params;

    const assessment = await Assessment.findById(id);
    if (!assessment.questions || assessment.questions.length === 0) {
      return res.status(400).json({ success: false, message: 'Assessment must have questions' });
    }

    assessment.status = 'Published';
    await assessment.save();

    res.status(200).json({
      success: true,
      message: 'Assessment published successfully',
      data: assessment
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
