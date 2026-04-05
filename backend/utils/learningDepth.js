/**
 * Learning Depth Calculation Engine
 * Analyzes student learning based on Bloom's taxonomy cognitive levels
 */

const COGNITIVE_LEVELS = {
  'Remember': 1,
  'Understand': 2,
  'Apply': 3,
  'Analyze': 4,
  'Evaluate': 5,
  'Create': 6
};

const COGNITIVE_LEVEL_WEIGHTS = {
  'Remember': 0.10,      // 10% - Base knowledge
  'Understand': 0.15,    // 15% - Comprehension
  'Apply': 0.20,         // 20% - Practical application
  'Analyze': 0.20,       // 20% - Deep analysis
  'Evaluate': 0.20,      // 20% - Critical evaluation
  'Create': 0.15         // 15% - Creative synthesis
};

/**
 * Calculate learning depth analysis for a single student result
 * @param {Object} resultData - Result data containing answers and marks
 * @param {Array} questions - Array of question objects with cognitive levels
 * @returns {Object} Learning depth analysis
 */
const calculateLearningDepth = (resultData, questions) => {
  const perLevel = {
    Remember: { obtained: 0, maximum: 0, percentage: 0 },
    Understand: { obtained: 0, maximum: 0, percentage: 0 },
    Apply: { obtained: 0, maximum: 0, percentage: 0 },
    Analyze: { obtained: 0, maximum: 0, percentage: 0 },
    Evaluate: { obtained: 0, maximum: 0, percentage: 0 },
    Create: { obtained: 0, maximum: 0, percentage: 0 }
  };

  let totalWeightedScore = 0;
  let totalPossibleScore = 0;

  // Calculate marks per cognitive level
  resultData.answers.forEach(answer => {
    const question = questions.find(q => q._id.toString() === answer.question.toString());
    if (question) {
      const level = question.cognitiveLevel;
      const maxMarks = question.maxMarks;
      const obtainedMarks = answer.marksObtained || 0;

      perLevel[level].maximum += maxMarks;
      perLevel[level].obtained += obtainedMarks;

      // Calculate weighted score
      const levelWeight = COGNITIVE_LEVEL_WEIGHTS[level];
      totalWeightedScore += (obtainedMarks / maxMarks) * levelWeight;
      totalPossibleScore += levelWeight;
    }
  });

  // Calculate percentages for each level
  Object.keys(perLevel).forEach(level => {
    if (perLevel[level].maximum > 0) {
      perLevel[level].percentage = Math.round(
        (perLevel[level].obtained / perLevel[level].maximum) * 100
      );
    }
  });

  // Calculate overall depth score (0-100)
  const overallDepthScore = totalPossibleScore > 0
    ? Math.round((totalWeightedScore / totalPossibleScore) * 100)
    : 0;

  // Identify strengths and weaknesses
  const strengths = [];
  const weaknesses = [];

  Object.keys(perLevel).forEach(level => {
    const percentage = perLevel[level].percentage;
    if (percentage >= 75) {
      strengths.push(level);
    } else if (percentage > 0 && percentage < 50) {
      weaknesses.push(level);
    }
  });

  return {
    perLevel,
    overallDepthScore,
    strengths,
    weaknesses
  };
};

/**
 * Generate learning recommendations based on depth analysis
 * @param {Object} analysis - Learning depth analysis result
 * @returns {Array} Array of recommendation strings
 */
const generateRecommendations = (analysis) => {
  const recommendations = [];

  if (analysis.strengths.length > 0) {
    recommendations.push(`✓ Strong understanding in: ${analysis.strengths.join(', ')}`);
  }

  if (analysis.weaknesses.length > 0) {
    recommendations.push(`⚠ Need improvement in: ${analysis.weaknesses.join(', ')}`);
  }

  // High-level recommendations based on overall depth
  if (analysis.overallDepthScore >= 80) {
    recommendations.push('Excellent learning depth! Ready for advanced topics.');
  } else if (analysis.overallDepthScore >= 60) {
    recommendations.push('Good progress. Focus on weak areas identified above.');
  } else if (analysis.overallDepthScore >= 40) {
    recommendations.push('Requires additional practice and revision.');
  } else {
    recommendations.push('Seek additional help and guidance from instructor.');
  }

  return recommendations;
};

/**
 * Calculate class-level analytics
 * @param {Array} allResults - Array of all student results
 * @returns {Object} Class-level statistics
 */
const calculateClassAnalytics = (allResults) => {
  if (allResults.length === 0) {
    return {
      averageDepthScore: 0,
      averagePercentage: 0,
      classPerLevel: {},
      performanceDistribution: { excellent: 0, good: 0, average: 0, poor: 0 }
    };
  }

  const perLevel = {
    Remember: { total: 0, count: 0 },
    Understand: { total: 0, count: 0 },
    Apply: { total: 0, count: 0 },
    Analyze: { total: 0, count: 0 },
    Evaluate: { total: 0, count: 0 },
    Create: { total: 0, count: 0 }
  };

  let totalDepthScore = 0;
  let totalPercentage = 0;
  const performanceDistribution = { excellent: 0, good: 0, average: 0, poor: 0 };

  allResults.forEach(result => {
    totalDepthScore += result.learningDepthAnalysis.overallDepthScore || 0;
    totalPercentage += result.percentage || 0;

    // Categorize performance
    const score = result.learningDepthAnalysis.overallDepthScore || 0;
    if (score >= 80) performanceDistribution.excellent++;
    else if (score >= 60) performanceDistribution.good++;
    else if (score >= 40) performanceDistribution.average++;
    else performanceDistribution.poor++;

    // Aggregate per-level stats
    Object.keys(result.learningDepthAnalysis.perLevel).forEach(level => {
      perLevel[level].total += result.learningDepthAnalysis.perLevel[level].percentage || 0;
      perLevel[level].count++;
    });
  });

  const classPerLevel = {};
  Object.keys(perLevel).forEach(level => {
    classPerLevel[level] = perLevel[level].count > 0
      ? Math.round(perLevel[level].total / perLevel[level].count)
      : 0;
  });

  return {
    averageDepthScore: Math.round(totalDepthScore / allResults.length),
    averagePercentage: Math.round(totalPercentage / allResults.length),
    classPerLevel,
    performanceDistribution,
    totalStudents: allResults.length
  };
};

export {
  calculateLearningDepth,
  generateRecommendations,
  calculateClassAnalytics,
  COGNITIVE_LEVELS,
  COGNITIVE_LEVEL_WEIGHTS
};
