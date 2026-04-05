import mongoose from 'mongoose';

const resultSchema = new mongoose.Schema({
  assessment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Assessment',
    required: true
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  answers: [{
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question'
    },
    studentAnswer: String,
    marksObtained: {
      type: Number,
      default: 0
    },
    cognitiveLevel: String,
    feedback: String,
    aiEvaluation: {
      conceptScore: {
        type: Number,
        default: 0
      },
      reasoningScore: {
        type: Number,
        default: 0
      },
      clarityScore: {
        type: Number,
        default: 0
      },
      feedback: {
        type: String,
        default: ''
      },
      missingConcepts: {
        type: [String],
        default: []
      }
    }
  }],
  totalMarksObtained: {
    type: Number,
    default: 0
  },
  totalMarksMaximum: {
    type: Number,
    default: 0
  },
  percentage: {
    type: Number,
    default: 0
  },
  learningDepthAnalysis: {
    perLevel: {
      Remember: { obtained: Number, maximum: Number, percentage: Number },
      Understand: { obtained: Number, maximum: Number, percentage: Number },
      Apply: { obtained: Number, maximum: Number, percentage: Number },
      Analyze: { obtained: Number, maximum: Number, percentage: Number },
      Evaluate: { obtained: Number, maximum: Number, percentage: Number },
      Create: { obtained: Number, maximum: Number, percentage: Number }
    },
    overallDepthScore: Number,
    strengths: [String],
    weaknesses: [String]
  },
  submittedAt: {
    type: Date,
    default: Date.now
  },
  gradedAt: Date,
  status: {
    type: String,
    enum: ['Submitted', 'Graded', 'Pending'],
    default: 'Pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Result', resultSchema);
