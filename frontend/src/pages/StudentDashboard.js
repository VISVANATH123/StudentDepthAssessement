import React, { useState, useEffect, useCallback } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import Card from '../components/Card';
import Button from '../components/Button';
import Loader from '../components/Loader';
import Modal from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { studentAPI, analyticsAPI } from '../services/api';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);

const StudentDashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [analyticsData, setAnalyticsData] = useState({ averageScores: {}, weakTopics: [], progressOverTime: [] });
  const [assessments, setAssessments] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [answerMap, setAnswerMap] = useState({});
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [showAttemptModal, setShowAttemptModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      const studentId = user?._id || user?.id;
      const [dashResponse, assessResponse] = await Promise.all([
        studentAPI.getDashboardData(),
        studentAPI.getAvailableAssessments()
      ]);

      let analyticsResponse = { data: { data: { averageScores: {}, weakTopics: [], progressOverTime: [] } } };
      if (studentId) {
        analyticsResponse = await analyticsAPI.getStudentAnalytics(studentId);
      }

      setDashboardData(dashResponse.data.data);
      setAssessments(assessResponse.data.data);
      setAnalyticsData(analyticsResponse.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user?._id || user?.id) {
      fetchDashboardData();
    }
  }, [fetchDashboardData, user]);

  const handleOpenAssessment = async (assessment) => {
    try {
      const response = await studentAPI.getAssessmentQuestions(assessment._id);
      const assessmentQuestions = response.data?.data?.questions || [];

      setSelectedAssessment(assessment);
      setQuestions(assessmentQuestions);
      setAnswerMap({});
      setSubmissionResult(null);
      setShowAttemptModal(true);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load assessment questions');
    }
  };

  const updateAnswer = (questionId, value) => {
    setAnswerMap((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmitAssessment = async () => {
    if (!selectedAssessment) {
      return;
    }

    try {
      setSubmitting(true);
      const response = await studentAPI.submitAssessment(selectedAssessment._id, { answers: answerMap });
      setSubmissionResult(response.data.data);
      await fetchDashboardData();
    } catch (err) {
      setError(err.response?.data?.message || 'Assessment submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  const progressLabels = analyticsData.progressOverTime.map((item) => item.period);

  const progressChartData = {
    labels: progressLabels,
    datasets: [
      {
        label: 'Average Percentage',
        data: analyticsData.progressOverTime.map((item) => item.averagePercentage),
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.2)',
        tension: 0.3
      },
      {
        label: 'Average Concept Score',
        data: analyticsData.progressOverTime.map((item) => item.averageConcept * 10),
        borderColor: '#16a34a',
        backgroundColor: 'rgba(22, 163, 74, 0.2)',
        tension: 0.3
      }
    ]
  };

  const weakTopicsChartData = {
    labels: analyticsData.weakTopics.map((item) => item.topic),
    datasets: [
      {
        label: 'Average Concept Score',
        data: analyticsData.weakTopics.map((item) => item.averageConceptScore),
        backgroundColor: '#f97316'
      }
    ]
  };

  if (loading) return <Loader message="Loading your dashboard..." />;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Welcome, Student!</h1>

        {error && (
          <div className="p-4 bg-red-100 text-red-700 border border-red-300 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Assessments Attempted</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{dashboardData?.totalAttempted || 0}</p>
              </div>
              <div className="text-4xl">📝</div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Average Percentage</p>
                <p className="text-4xl font-bold text-blue-600 mt-2">{dashboardData?.averagePercentage || 0}%</p>
              </div>
              <div className="text-4xl">📊</div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Learning Depth Score</p>
                <p className="text-4xl font-bold text-purple-600 mt-2">{dashboardData?.averageDepth || 0}%</p>
              </div>
              <div className="text-4xl">🎯</div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Courses Enrolled</p>
                <p className="text-4xl font-bold text-green-600 mt-2">{dashboardData?.enrolledCourses || 0}</p>
              </div>
              <div className="text-4xl">📚</div>
            </div>
          </Card>
        </div>

        {/* Available Assessments */}
        <Card className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Assessments</h2>

          {assessments.length > 0 ? (
            <div className="space-y-4">
              {assessments.map((assessment) => (
                <div key={assessment._id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900">{assessment.title}</h3>
                      <p className="text-gray-600 text-sm mt-1">{assessment.description}</p>
                      <div className="flex gap-4 mt-3 text-sm text-gray-600">
                        <span>📚 {assessment.course?.name}</span>
                        <span>⏱️ {assessment.duration} min</span>
                        <span>⭐ {assessment.totalMarks} marks</span>
                      </div>
                    </div>
                    <Button onClick={() => handleOpenAssessment(assessment)}>Attempt</Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 text-center py-8">No assessments available yet.</p>
          )}
        </Card>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <h3 className="text-xl font-bold text-gray-900 mb-4">📋 View Results</h3>
            <p className="text-gray-600 mb-4">Check your performance and learning depth analysis</p>
            <Button fullWidth variant="outline">Results Coming Soon</Button>
          </Card>

          <Card>
            <h3 className="text-xl font-bold text-gray-900 mb-4">📈 Analytics</h3>
            <p className="text-gray-600 mb-4">Track your learning progress over time</p>
            <Button fullWidth variant="outline">Analytics Active Below</Button>
          </Card>

          <Card>
            <h3 className="text-xl font-bold text-gray-900 mb-4">🎯 Performance</h3>
            <p className="text-gray-600 mb-4">Review your cognitive level performance</p>
            <Button fullWidth variant="outline">Performance Coming Soon</Button>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <Card>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Progress Over Time</h2>
            {analyticsData.progressOverTime.length > 0 ? (
              <Line data={progressChartData} />
            ) : (
              <p className="text-gray-600">No progress data yet.</p>
            )}
          </Card>

          <Card>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Weak Topics</h2>
            {analyticsData.weakTopics.length > 0 ? (
              <Bar data={weakTopicsChartData} />
            ) : (
              <p className="text-gray-600">No weak topics detected.</p>
            )}
          </Card>
        </div>

        <Card className="mt-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">AI Score Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">Concept</p>
              <p className="text-2xl font-bold text-blue-700">{analyticsData.averageScores.conceptScore || 0}/10</p>
            </div>
            <div className="p-4 bg-emerald-50 rounded-lg">
              <p className="text-sm text-gray-600">Reasoning</p>
              <p className="text-2xl font-bold text-emerald-700">{analyticsData.averageScores.reasoningScore || 0}/10</p>
            </div>
            <div className="p-4 bg-amber-50 rounded-lg">
              <p className="text-sm text-gray-600">Clarity</p>
              <p className="text-2xl font-bold text-amber-700">{analyticsData.averageScores.clarityScore || 0}/10</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-gray-600">Overall %</p>
              <p className="text-2xl font-bold text-purple-700">{analyticsData.averageScores.overallPercentage || 0}%</p>
            </div>
          </div>
        </Card>
      </div>

      <Modal
        isOpen={showAttemptModal}
        onClose={() => setShowAttemptModal(false)}
        title={selectedAssessment ? `Attempt: ${selectedAssessment.title}` : 'Attempt Assessment'}
        size="xl"
      >
        {questions.length === 0 ? (
          <p className="text-gray-600">No questions found in this assessment.</p>
        ) : (
          <div className="space-y-6 max-h-[65vh] overflow-y-auto pr-2">
            {questions.map((question, index) => (
              <div key={question._id} className="border border-gray-200 rounded-lg p-4">
                <p className="font-semibold text-gray-900 mb-2">
                  Q{index + 1}. {question.questionText}
                </p>
                <p className="text-sm text-gray-600 mb-3">
                  Type: {question.questionType} | Difficulty: {question.difficulty} | Topic: {question.topic || question.cognitiveLevel}
                </p>

                {question.questionType === 'MCQ' ? (
                  <div className="space-y-2">
                    {(question.options || []).map((option, optionIndex) => (
                      <label key={`${question._id}-${optionIndex}`} className="flex items-center gap-2 text-gray-700">
                        <input
                          type="radio"
                          name={question._id}
                          value={option}
                          checked={answerMap[question._id] === option}
                          onChange={(event) => updateAnswer(question._id, event.target.value)}
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                ) : (
                  <textarea
                    rows="4"
                    value={answerMap[question._id] || ''}
                    onChange={(event) => updateAnswer(question._id, event.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Write your descriptive answer here..."
                  />
                )}
              </div>
            ))}

            <div className="flex gap-3">
              <Button onClick={handleSubmitAssessment} disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Assessment'}
              </Button>
              <Button variant="secondary" onClick={() => setShowAttemptModal(false)}>
                Close
              </Button>
            </div>

            {submissionResult?.adaptiveRecommendation && (
              <div className="p-4 rounded-lg bg-indigo-50 border border-indigo-200">
                <h3 className="font-bold text-indigo-900 mb-1">Adaptive Difficulty Insight</h3>
                <p className="text-indigo-800">
                  Avg score: {submissionResult.adaptiveRecommendation.averageScore}/10.
                  Suggested next difficulty: {submissionResult.adaptiveRecommendation.targetDifficulty}.
                </p>
                {submissionResult.adaptiveRecommendation.nextQuestion?.questionText && (
                  <p className="text-indigo-800 mt-2">
                    Next suggested question: {submissionResult.adaptiveRecommendation.nextQuestion.questionText}
                  </p>
                )}
              </div>
            )}

            {submissionResult?.answers?.some((answer) => answer.aiEvaluation?.feedback) && (
              <div className="space-y-3">
                <h3 className="font-bold text-gray-900">AI Feedback</h3>
                {submissionResult.answers
                  .filter((answer) => answer.aiEvaluation?.feedback)
                  .map((answer) => (
                    <div key={answer.question} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                      <p className="text-sm text-gray-600 mb-1">Concept: {answer.aiEvaluation.conceptScore}/10</p>
                      <p className="text-sm text-gray-600 mb-1">Reasoning: {answer.aiEvaluation.reasoningScore}/10</p>
                      <p className="text-sm text-gray-600 mb-1">Clarity: {answer.aiEvaluation.clarityScore}/10</p>
                      <p className="text-gray-800 mt-2">{answer.aiEvaluation.feedback}</p>
                      {answer.aiEvaluation.missingConcepts?.length > 0 && (
                        <p className="text-sm text-red-600 mt-2">
                          Missing concepts: {answer.aiEvaluation.missingConcepts.join(', ')}
                        </p>
                      )}
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default StudentDashboard;
