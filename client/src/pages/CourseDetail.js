import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import Layout from '../components/Layout';
import { Play, CheckCircle, Clock, BookOpen, User } from 'lucide-react';

function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [enrolled, setEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    fetchCourseDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]); // id is the only external dependency

  const fetchCourseDetails = async () => {
    try {
      const [courseRes, enrollmentRes, progressRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/courses/${id}`),
        axios.get('http://localhost:5000/api/enrollments/my/enrollments'),
        axios.get(`http://localhost:5000/api/progress/${id}`).catch(() => ({ data: null }))
      ]);
      
      setCourse(courseRes.data);
      setProgress(progressRes.data);
      
      const isEnrolled = enrollmentRes.data.some(e => e.course._id === id);
      setEnrolled(isEnrolled);
      setLoading(false);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load course');
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    try {
      await axios.post(`http://localhost:5000/api/enrollments/${id}`);
      toast.success('Successfully enrolled!');
      setEnrolled(true);
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Failed to enroll');
    }
  };

  const handleContinue = () => {
    navigate(`/progress/${id}`);
  };

  const markLessonComplete = async (lessonId, completed) => {
    try {
      await axios.post(`http://localhost:5000/api/progress/${id}/lesson/${lessonId}`, {
        completed: !completed
      });
      fetchCourseDetails();
      toast.success('Progress updated!');
    } catch (err) {
      toast.error('Failed to update progress');
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-12">Loading...</div>
      </Layout>
    );
  }

  if (!course) {
    return (
      <Layout>
        <div className="text-center py-12">Course not found</div>
      </Layout>
    );
  }

  const isCompleted = (lessonId) => {
    return progress?.completedLessons?.some(l => l.lessonId === lessonId);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
            <p className="text-xl text-blue-100 mb-4">{course.description}</p>
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                <span>Instructor: {course.instructor?.name}</span>
              </div>
              <div className="flex items-center">
                <BookOpen className="h-5 w-5 mr-2" />
                <span>{course.lessons?.length || 0} Lessons</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                <span>{course.level}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow p-6 mb-6">
                <h2 className="text-2xl font-bold mb-4">Course Content</h2>
                <div className="space-y-4">
                  {course.lessons?.map((lesson, index) => (
                    <div key={lesson._id || index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-2">{lesson.title}</h3>
                          <p className="text-gray-600">{lesson.description}</p>
                          {lesson.videoUrl && (
                            <div className="mt-2">
                              <a
                                href={lesson.videoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:text-blue-700 flex items-center"
                              >
                                <Play className="h-4 w-4 mr-1" />
                                Watch Video
                              </a>
                            </div>
                          )}
                        </div>
                        {enrolled && (
                          <button
                            onClick={() => markLessonComplete(lesson._id, isCompleted(lesson._id))}
                            className={`ml-4 px-3 py-1 rounded-md text-sm ${
                              isCompleted(lesson._id)
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {isCompleted(lesson._id) ? (
                              <CheckCircle className="h-5 w-5" />
                            ) : (
                              'Mark Complete'
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow p-6 sticky top-8">
                <h3 className="text-xl font-bold mb-4">Course Overview</h3>
                {!enrolled ? (
                  <button
                    onClick={handleEnroll}
                    className="w-full bg-blue-600 text-white px-4 py-3 rounded-md hover:bg-blue-700 transition font-semibold"
                  >
                    Enroll Now
                  </button>
                ) : (
                  <>
                    <div className="mb-4">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-gray-600">Progress</span>
                        <span className="text-sm font-semibold">
                          {Math.round(progress?.overallProgress || 0)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 rounded-full h-2 transition-all"
                          style={{ width: `${progress?.overallProgress || 0}%` }}
                        />
                      </div>
                    </div>
                    <button
                      onClick={handleContinue}
                      className="w-full bg-green-600 text-white px-4 py-3 rounded-md hover:bg-green-700 transition font-semibold"
                    >
                      Continue Learning
                    </button>
                  </>
                )}
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-semibold mb-2">What you'll learn</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>✓ Comprehensive course content</li>
                    <li>✓ Practical hands-on exercises</li>
                    <li>✓ Expert instruction</li>
                    <li>✓ Lifetime access</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default CourseDetail;