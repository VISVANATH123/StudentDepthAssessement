import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import Loader from '../components/Loader';
import { adminAPI } from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getSystemAnalytics();
      setStats(response.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader message="Loading system analytics..." />;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

        {error && (
          <div className="p-4 bg-red-100 text-red-700 border border-red-300 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Total Users</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{stats?.totalUsers || 0}</p>
              </div>
              <div className="text-4xl">👥</div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Total Courses</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{stats?.totalCourses || 0}</p>
              </div>
              <div className="text-4xl">📚</div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Total Results</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{stats?.totalResults || 0}</p>
              </div>
              <div className="text-4xl">📊</div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Avg Depth Score</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{stats?.classAnalytics?.averageDepthScore || 0}%</p>
              </div>
              <div className="text-4xl">📈</div>
            </div>
          </Card>
        </div>

        {/* Users by Role */}
        <Card className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Users by Role</h2>
          <div className="grid grid-cols-3 gap-6">
            {stats?.usersByRole?.map((roleData) => (
              <div key={roleData._id} className="text-center">
                <p className="text-gray-600 font-semibold">{roleData._id}</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">{roleData.count}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Management Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-xl font-bold text-gray-900 mb-4">User Management</h3>
            <p className="text-gray-600 mb-4">Manage system users and their roles</p>
            <Button fullWidth href="/admin/users">View Users</Button>
          </Card>

          <Card>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Course Management</h3>
            <p className="text-gray-600 mb-4">Manage courses and assignments</p>
            <Button fullWidth href="/admin/courses">View Courses</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
