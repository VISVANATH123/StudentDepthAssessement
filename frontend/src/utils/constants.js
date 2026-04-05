export const COGNITIVE_LEVELS = [
  'Remember',
  'Understand',
  'Apply',
  'Analyze',
  'Evaluate',
  'Create'
];

export const COGNITIVE_LEVEL_DESC = {
  Remember: 'Basic recall of facts and concepts',
  Understand: 'Comprehension and explanation',
  Apply: 'Use information in new situations',
  Analyze: 'Draw connections and see relationships',
  Evaluate: 'Make judgments and assessments',
  Create: 'Combine elements to create something new'
};

export const QUESTION_TYPES = ['MCQ', 'ShortAnswer', 'Essay'];

export const DIFFICULTY_LEVELS = ['Easy', 'Medium', 'Hard'];

export const ROLES = {
  ADMIN: 'Admin',
  FACULTY: 'Faculty',
  STUDENT: 'Student'
};

export const ASSESSMENT_STATUS = {
  DRAFT: 'Draft',
  PUBLISHED: 'Published',
  CLOSED: 'Closed'
};

export const RESULT_STATUS = {
  SUBMITTED: 'Submitted',
  GRADED: 'Graded',
  PENDING: 'Pending'
};

export const PERFORMANCE_THRESHOLDS = {
  EXCELLENT: 80,
  GOOD: 60,
  AVERAGE: 40,
  POOR: 0
};

export const getPerformanceLevel = (percentage) => {
  if (percentage >= PERFORMANCE_THRESHOLDS.EXCELLENT) return 'Excellent';
  if (percentage >= PERFORMANCE_THRESHOLDS.GOOD) return 'Good';
  if (percentage >= PERFORMANCE_THRESHOLDS.AVERAGE) return 'Average';
  return 'Poor';
};

export const getColorForLevel = (level) => {
  const colors = {
    Excellent: '#10b981',
    Good: '#3b82f6',
    Average: '#f59e0b',
    Poor: '#ef4444'
  };
  return colors[level] || '#6b7280';
};

export const getCognitiveColor = (level) => {
  const colors = {
    Remember: '#ef4444',
    Understand: '#f97316',
    Apply: '#eab308',
    Analyze: '#3b82f6',
    Evaluate: '#8b5cf6',
    Create: '#ec4899'
  };
  return colors[level] || '#6b7280';
};
