import Assessment from '../models/Assessment.js';
import Result from '../models/Result.js';
import Question from '../models/Question.js';
import Course from '../models/Course.js';
import User from '../models/User.js';
import { calculateLearningDepth, generateRecommendations } from '../utils/learningDepth.js';
import { evaluateAnswer } from '../services/aiEvaluator.js';

const DESCRIPTIVE_TYPES = ['ShortAnswer', 'Essay'];

const normalizeAnswerFromPayload = (answers, question, index) => {
  if (!answers) {
    return '';
  }

  if (Array.isArray(answers)) {
    const entry = answers[index];
    if (typeof entry === 'string') {
      return entry;
    }
    if (entry && typeof entry === 'object') {
      return entry.answer || entry.studentAnswer || '';
    }
    return '';
  }

  if (typeof answers === 'object') {
    return answers[question._id.toString()] || '';
  }

  return '';
};

const computeAverageTenScale = (answerItems, questionMap) => {
  const scoreBucket = answerItems.map((item) => {
    const question = questionMap.get(item.question.toString());

    if (item.aiEvaluation && (item.aiEvaluation.conceptScore || item.aiEvaluation.reasoningScore || item.aiEvaluation.clarityScore)) {
      return (item.aiEvaluation.conceptScore + item.aiEvaluation.reasoningScore + item.aiEvaluation.clarityScore) / 3;
    }

    const maxMarks = question?.maxMarks || 0;
    if (!maxMarks) {
      return 0;
    }

    return (item.marksObtained / maxMarks) * 10;
  });

  if (scoreBucket.length === 0) {
    return 0;
  }

  return scoreBucket.reduce((sum, score) => sum + score, 0) / scoreBucket.length;
};

const getTargetDifficulty = (averageScore) => {
  if (averageScore > 8) {
    return 'Hard';
  }
  if (averageScore < 5) {
    return 'Easy';
  }
  return 'Medium';
};

const getAdaptiveQuestion = async (assessment, attemptedQuestionIds, targetDifficulty) => {
  const sameCourseAssessments = await Assessment.find({ course: assessment.course }).select('_id');
  const assessmentIds = sameCourseAssessments.map((item) => item._id);

  const [suggestion] = await Question.aggregate([
    {
      $match: {
        assessment: { $in: assessmentIds },
        difficulty: targetDifficulty,
        _id: {
          $nin: attemptedQuestionIds
        }
      }
    },
    { $sample: { size: 1 } },
    {
      $project: {
        questionText: 1,
        questionType: 1,
        cognitiveLevel: 1,
        difficulty: 1,
        topic: 1,
        options: 1
      }
    }
  ]);

  return suggestion || null;
};

// Get available assessments for student
export const getAvailableAssessments = async (req, res) => {
  try {
    const studentId = req.user.id;

    // Get courses the student is enrolled in
    const courses = await Course.find({ students: studentId }).select('_id');
    const courseIds = courses.map(c => c._id);

    // Get published assessments from these courses
    const assessments = await Assessment.find({
      course: { $in: courseIds },
      status: 'Published'
    }).populate('course', 'name code');

    res.status(200).json({
      success: true,
      message: 'Assessments retrieved',
      data: assessments
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get assessment questions (without answers)
export const getAssessmentQuestions = async (req, res) => {
  try {
    const { assessmentId } = req.params;

    const assessment = await Assessment.findById(assessmentId)
      .populate({
        path: 'questions',
        select: 'questionText questionType options difficulty topic cognitiveLevel maxMarks'
      })
      .populate('course', 'name');

    if (!assessment) {
      return res.status(404).json({ success: false, message: 'Assessment not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Questions retrieved',
      data: assessment
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Submit assessment
export const submitAssessment = async (req, res) => {
  try {
    const { assessmentId } = req.params;
    const { answers } = req.body;
    const studentId = req.user.id;

    // Check if already submitted
    const existingResult = await Result.findOne({ assessment: assessmentId, student: studentId });
    if (existingResult) {
      return res.status(400).json({ success: false, message: 'Assessment already submitted' });
    }

    // Get assessment
    const assessment = await Assessment.findById(assessmentId)
      .populate('questions')
      .populate('course', '_id');

    if (!assessment) {
      return res.status(404).json({ success: false, message: 'Assessment not found' });
    }

    const questionMap = new Map(assessment.questions.map((question) => [question._id.toString(), question]));

    const formattedAnswers = [];
    let totalMarksObtained = 0;

    for (let index = 0; index < assessment.questions.length; index += 1) {
      const question = assessment.questions[index];
      const studentAnswer = `${normalizeAnswerFromPayload(answers, question, index)}`.trim();

      let marksObtained = 0;
      let aiEvaluation = undefined;
      let feedback = '';

      if (DESCRIPTIVE_TYPES.includes(question.questionType)) {
        if (studentAnswer) {
          aiEvaluation = await evaluateAnswer(question, studentAnswer);
          const aiAverage = (aiEvaluation.conceptScore + aiEvaluation.reasoningScore + aiEvaluation.clarityScore) / 3;
          marksObtained = Number(((aiAverage / 10) * question.maxMarks).toFixed(2));
          feedback = aiEvaluation.feedback || '';
        }
      } else if (question.correctAnswer && studentAnswer) {
        const isCorrect = question.correctAnswer.trim().toLowerCase() === studentAnswer.trim().toLowerCase();
        marksObtained = isCorrect ? question.maxMarks : 0;
      }

      totalMarksObtained += marksObtained;
      formattedAnswers.push({
        question: question._id,
        studentAnswer,
        marksObtained,
        cognitiveLevel: question.cognitiveLevel,
        feedback,
        aiEvaluation
      });
    }

    const maxMarks = assessment.totalMarks || assessment.questions.reduce((sum, item) => sum + (item.maxMarks || 0), 0);
    const percentage = maxMarks > 0 ? Math.round((totalMarksObtained / maxMarks) * 100) : 0;

    const averageTenScale = computeAverageTenScale(formattedAnswers, questionMap);
    const targetDifficulty = getTargetDifficulty(averageTenScale);
    const adaptiveQuestion = await getAdaptiveQuestion(
      assessment,
      assessment.questions.map((question) => question._id),
      targetDifficulty
    );

    const result = new Result({
      assessment: assessmentId,
      student: studentId,
      answers: formattedAnswers,
      totalMarksObtained,
      totalMarksMaximum: maxMarks,
      percentage,
      status: 'Submitted',
      submittedAt: new Date()
    });

    await result.save();
    await result.populate('assessment');

    res.status(201).json({
      success: true,
      message: 'Assessment submitted successfully',
      data: {
        ...result.toObject(),
        adaptiveRecommendation: {
          targetDifficulty,
          averageScore: Number(averageTenScale.toFixed(2)),
          nextQuestion: adaptiveQuestion
        }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get student results
export const getStudentResults = async (req, res) => {
  try {
    const studentId = req.user.id;

    const results = await Result.find({ student: studentId })
      .populate('assessment', 'title course')
      .populate({
        path: 'assessment',
        populate: { path: 'course', select: 'name' }
      });

    res.status(200).json({
      success: true,
      message: 'Results retrieved',
      data: results
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single result with analysis
export const getResultWithAnalysis = async (req, res) => {
  try {
    const { resultId } = req.params;
    const studentId = req.user.id;

    const result = await Result.findOne({ _id: resultId, student: studentId })
      .populate('assessment')
      .populate('student', 'name email');

    if (!result) {
      return res.status(404).json({ success: false, message: 'Result not found' });
    }

    // Generate recommendations
    const recommendations = generateRecommendations(result.learningDepthAnalysis);

    res.status(200).json({
      success: true,
      message: 'Result retrieved with analysis',
      data: {
        ...result.toObject(),
        recommendations
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get student dashboard data
export const getDashboardData = async (req, res) => {
  try {
    const studentId = req.user.id;

    // Get total assessments attempted
    const totalAttempted = await Result.countDocuments({ student: studentId });

    // Get average percentage
    const results = await Result.find({ student: studentId, status: 'Graded' });
    const averagePercentage = results.length > 0
      ? Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / results.length)
      : 0;

    // Get average depth score
    const averageDepth = results.length > 0
      ? Math.round(results.reduce((sum, r) => sum + (r.learningDepthAnalysis?.overallDepthScore || 0), 0) / results.length)
      : 0;

    // Get enrolled courses
    const courses = await Course.find({ students: studentId }).select('name code');

    res.status(200).json({
      success: true,
      message: 'Dashboard data retrieved',
      data: {
        totalAttempted,
        averagePercentage,
        averageDepth,
        enrolledCourses: courses.length,
        gradedResults: results.length
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Enroll in course
export const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const studentId = req.user.id;

    const course = await Course.findByIdAndUpdate(
      courseId,
      { $addToSet: { students: studentId } },
      { new: true }
    ).populate('faculty', 'name');

    const user = await User.findByIdAndUpdate(
      studentId,
      { $addToSet: { enrolledCourses: courseId } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Enrolled successfully',
      data: course
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get performance summary
export const getPerformanceSummary = async (req, res) => {
  try {
    const studentId = req.user.id;

    const results = await Result.find({ student: studentId, status: 'Graded' });

    const summary = {
      totalAssessments: results.length,
      averagePercentage: 0,
      averageDepthScore: 0,
      performanceByLevel: {}
    };

    if (results.length > 0) {
      summary.averagePercentage = Math.round(
        results.reduce((sum, r) => sum + r.percentage, 0) / results.length
      );
      summary.averageDepthScore = Math.round(
        results.reduce((sum, r) => sum + r.learningDepthAnalysis.overallDepthScore, 0) / results.length
      );

      // Aggregate performance by level
      const levelData = {
        Remember: { total: 0, count: 0 },
        Understand: { total: 0, count: 0 },
        Apply: { total: 0, count: 0 },
        Analyze: { total: 0, count: 0 },
        Evaluate: { total: 0, count: 0 },
        Create: { total: 0, count: 0 }
      };

      results.forEach(result => {
        Object.keys(result.learningDepthAnalysis.perLevel).forEach(level => {
          levelData[level].total += result.learningDepthAnalysis.perLevel[level].percentage || 0;
          levelData[level].count++;
        });
      });

      Object.keys(levelData).forEach(level => {
        summary.performanceByLevel[level] = levelData[level].count > 0
          ? Math.round(levelData[level].total / levelData[level].count)
          : 0;
      });
    }

    res.status(200).json({
      success: true,
      message: 'Performance summary retrieved',
      data: summary
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
