import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';
import { BookOpen, Users, TrendingUp, Award } from 'lucide-react';

function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({});
  const [recentCourses, setRecentCourses] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [enrollmentsRes, progressRes] = await Promise.all([
        axios.get('http://localhost:5000/api/enrollments/my/enrollments'),
        axios.get('http://localhost:5000/api/progress/my/progress')
      ]);
      
      setRecentCourses(enrollmentsRes.data.slice(0, 3));
      setStats({
        enrolled: enrollmentsRes.data.length,
        completed: progressRes.data.filter(p => p.overallProgress === 100).length,
        inProgress: progressRes.data.filter(p => p.overallProgress > 0 && p.overallProgress < 100).length
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome message */}
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Welcome back, {user?.name}!
          </h1>

          {/* Stats Grid – 4 cards on large screens, 1 on small */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {/* Enrolled Courses Card */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-full">
                  <BookOpen className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-500">Enrolled Courses</p>
                  <p className="text-2xl font-semibold text-gray-900">{stats.enrolled || 0}</p>
                </div>
              </div>
            </div>

            {/* Completed Courses Card */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-full">
                  <Award className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-500">Completed</p>
                  <p className="text-2xl font-semibold text-gray-900">{stats.completed || 0}</p>
                </div>
              </div>
            </div>

            {/* In Progress Card */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 bg-yellow-100 rounded-full">
                  <TrendingUp className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-500">In Progress</p>
                  <p className="text-2xl font-semibold text-gray-900">{stats.inProgress || 0}</p>
                </div>
              </div>
            </div>

            {/* Instructor Only: My Students Card */}
            {user?.role === 'instructor' && (
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-3 bg-purple-100 rounded-full">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-500">My Students</p>
                    <p className="text-2xl font-semibold text-gray-900">0</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Recent Courses Section */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Recent Courses</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {recentCourses.length > 0 ? (
                recentCourses.map(enrollment => (
                  <Link
                    key={enrollment._id}
                    to={`/courses/${enrollment.course._id}`}
                    className="block px-6 py-4 hover:bg-gray-50 transition"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">
                          {enrollment.course.title}
                        </h3>
                        <p className="text-sm text-gray-500">
                          Instructor: {enrollment.course.instructor?.name}
                        </p>
                      </div>
                      <span className="text-sm text-blue-600">Continue Learning →</span>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="px-6 py-8 text-center text-gray-500">
                  <p>No courses enrolled yet.</p>
                  <Link to="/courses" className="mt-2 inline-block text-blue-600 hover:text-blue-700">
                    Browse Courses →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;