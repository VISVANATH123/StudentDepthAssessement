import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = {
    Admin: [
      { name: 'Dashboard', path: '/admin', icon: '📊' },
      { name: 'Users', path: '/admin/users', icon: '👥' },
      { name: 'Courses', path: '/admin/courses', icon: '📚' },
      { name: 'Analytics', path: '/admin/analytics', icon: '📈' }
    ],
    Faculty: [
      { name: 'Dashboard', path: '/faculty', icon: '📊' },
      { name: 'Assessments', path: '/faculty/assessments', icon: '📝' },
      { name: 'Grading', path: '/faculty/grading', icon: '✓' },
      { name: 'Analytics', path: '/faculty/analytics', icon: '📈' }
    ],
    Student: [
      { name: 'Dashboard', path: '/student', icon: '📊' },
      { name: 'Assessments', path: '/student/assessments', icon: '📝' },
      { name: 'Results', path: '/student/results', icon: '📋' },
      { name: 'Analytics', path: '/student/analytics', icon: '📈' }
    ]
  };

  const items = menuItems[user?.role] || [];
  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg fixed bottom-4 right-4 z-50 bg-white shadow-lg"
      >
        ☰
      </button>

      {/* Sidebar */}
      <aside className={`${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 fixed md:relative md:w-64 w-64 h-screen bg-gray-50 border-r border-gray-200 overflow-y-auto`}>
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-8">Menu</h2>
          <nav className="space-y-2">
            {items.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 rounded-lg transition-all ${
                  isActive(item.path)
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-40 md:hidden z-40"
        ></div>
      )}
    </>
  );
};

export default Sidebar;
