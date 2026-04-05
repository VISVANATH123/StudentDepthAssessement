import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  assessment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Assessment',
    required: true
  },
  questionText: {
    type: String,
    required: true
  },
  questionType: {
    type: String,
    enum: ['MCQ', 'ShortAnswer', 'Essay'],
    default: 'MCQ'
  },
  cognitiveLevel: {
    type: String,
    enum: ['Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'],
    required: true
  },
  topic: {
    type: String,
    default: ''
  },
  maxMarks: {
    type: Number,
    required: true,
    default: 1
  },
  options: [String], // For MCQ
  correctAnswer: String, // For MCQ or Short Answer
  modelAnswer: String, // For Essay/description
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium'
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

export default mongoose.model('Question', questionSchema);
