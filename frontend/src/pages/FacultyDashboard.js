import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import Loader from '../components/Loader';
import Modal from '../components/Modal';
import { facultyAPI } from '../services/api';
import { COGNITIVE_LEVELS } from '../utils/constants';

const FacultyDashboard = () => {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    course: '',
    totalMarks: '',
    duration: ''
  });

  useEffect(() => {
    fetchAssessments();
  }, []);

  const fetchAssessments = async () => {
    try {
      setLoading(true);
      const response = await facultyAPI.getFacultyAssessments();
      setAssessments(response.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load assessments');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAssessment = async (e) => {
    e.preventDefault();
    try {
      await facultyAPI.createAssessment(formData);
      setShowModal(false);
      setFormData({ title: '', description: '', course: '', totalMarks: '', duration: '' });
      fetchAssessments();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create assessment');
    }
  };

  if (loading) return <Loader message="Loading assessments..." />;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Faculty Dashboard</h1>
          <Button onClick={() => setShowModal(true)} className="bg-blue-600 text-white">
            + Create Assessment
          </Button>
        </div>

        {error && (
          <div className="p-4 bg-red-100 text-red-700 border border-red-300 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Assessment List */}
        <div className="grid grid-cols-1 gap-6">
          {assessments.length > 0 ? (
            assessments.map((assessment) => (
              <Card key={assessment._id} className="hover:shadow-lg">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{assessment.title}</h3>
                    <p className="text-gray-600 mb-3">{assessment.description}</p>
                    <div className="flex gap-4 text-sm text-gray-600">
                      <span>📚 Course: {assessment.course?.name}</span>
                      <span>❓ Questions: {assessment.questions?.length || 0}</span>
                      <span>⏱️ Duration: {assessment.duration || '-'} min</span>
                      <span className={`font-semibold ${assessment.status === 'Published' ? 'text-green-600' : 'text-yellow-600'}`}>
                        {assessment.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" href={`/faculty/assessments/${assessment._id}`}>View</Button>
                    {assessment.status === 'Draft' && (
                      <Button size="sm" variant="secondary">Edit</Button>
                    )}
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="text-center py-12">
              <p className="text-gray-600 text-lg mb-4">No assessments yet.</p>
              <Button onClick={() => setShowModal(true)}>Create Your First Assessment</Button>
            </Card>
          )}
        </div>
      </div>

      {/* Create Assessment Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create New Assessment" size="lg">
        <form onSubmit={handleCreateAssessment} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Assessment title"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Assessment description"
              rows="3"
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Total Marks *</label>
              <input
                type="number"
                required
                min="1"
                value={formData.totalMarks}
                onChange={(e) => setFormData({ ...formData, totalMarks: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="100"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Duration (min) *</label>
              <input
                type="number"
                required
                min="5"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="60"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" fullWidth className="bg-blue-600 text-white">Create Assessment</Button>
            <Button type="button" variant="secondary" fullWidth onClick={() => setShowModal(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default FacultyDashboard;
