import mongoose from 'mongoose';
import Result from '../models/Result.js';

export const getStudentAnalytics = async (req, res) => {
  try {
    const { id } = req.params;
    const requester = req.user;

    if (requester.role === 'Student' && requester.id !== id) {
      return res.status(403).json({ success: false, message: 'Access denied for requested student analytics' });
    }

    const studentObjectId = new mongoose.Types.ObjectId(id);

    const weakTopicAggregation = await Result.aggregate([
      { $match: { student: studentObjectId } },
      { $unwind: '$answers' },
      {
        $lookup: {
          from: 'questions',
          localField: 'answers.question',
          foreignField: '_id',
          as: 'questionDetails'
        }
      },
      {
        $unwind: {
          path: '$questionDetails',
          preserveNullAndEmptyArrays: true
        }
      },
      {
        $project: {
          topic: {
            $ifNull: ['$questionDetails.topic', '$answers.cognitiveLevel']
          },
          conceptScore: '$answers.aiEvaluation.conceptScore',
          submittedAt: '$submittedAt'
        }
      },
      {
        $match: {
          topic: { $nin: [null, ''] },
          conceptScore: { $ne: null }
        }
      },
      {
        $group: {
          _id: '$topic',
          avgConceptScore: { $avg: '$conceptScore' },
          attempts: { $sum: 1 }
        }
      },
      { $sort: { avgConceptScore: 1 } }
    ]);

    const progressAggregation = await Result.aggregate([
      { $match: { student: studentObjectId } },
      {
        $project: {
          submittedAt: 1,
          percentage: 1,
          avgConceptScore: { $avg: '$answers.aiEvaluation.conceptScore' },
          avgReasoningScore: { $avg: '$answers.aiEvaluation.reasoningScore' },
          avgClarityScore: { $avg: '$answers.aiEvaluation.clarityScore' }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$submittedAt' },
            month: { $month: '$submittedAt' }
          },
          averagePercentage: { $avg: '$percentage' },
          averageConcept: { $avg: '$avgConceptScore' },
          averageReasoning: { $avg: '$avgReasoningScore' },
          averageClarity: { $avg: '$avgClarityScore' },
          attempts: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    const allResults = await Result.find({ student: id }).select('answers percentage').lean();
    const aiEntries = allResults.flatMap((result) => result.answers || []).filter((answer) => answer.aiEvaluation);

    const averageScores = {
      conceptScore: aiEntries.length > 0
        ? Number((aiEntries.reduce((sum, item) => sum + (item.aiEvaluation?.conceptScore || 0), 0) / aiEntries.length).toFixed(2))
        : 0,
      reasoningScore: aiEntries.length > 0
        ? Number((aiEntries.reduce((sum, item) => sum + (item.aiEvaluation?.reasoningScore || 0), 0) / aiEntries.length).toFixed(2))
        : 0,
      clarityScore: aiEntries.length > 0
        ? Number((aiEntries.reduce((sum, item) => sum + (item.aiEvaluation?.clarityScore || 0), 0) / aiEntries.length).toFixed(2))
        : 0,
      overallPercentage: allResults.length > 0
        ? Number((allResults.reduce((sum, item) => sum + (item.percentage || 0), 0) / allResults.length).toFixed(2))
        : 0
    };

    const weakTopics = weakTopicAggregation
      .map((item) => ({
        topic: item._id,
        averageConceptScore: Number(item.avgConceptScore.toFixed(2)),
        attempts: item.attempts
      }))
      .filter((item) => item.averageConceptScore < 6);

    const progressOverTime = progressAggregation.map((item) => ({
      period: `${item._id.year}-${String(item._id.month).padStart(2, '0')}`,
      averagePercentage: Number((item.averagePercentage || 0).toFixed(2)),
      averageConcept: Number((item.averageConcept || 0).toFixed(2)),
      averageReasoning: Number((item.averageReasoning || 0).toFixed(2)),
      averageClarity: Number((item.averageClarity || 0).toFixed(2)),
      attempts: item.attempts
    }));

    return res.status(200).json({
      success: true,
      message: 'Student analytics retrieved',
      data: {
        averageScores,
        weakTopics,
        progressOverTime
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
