import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, MoveUp, MoveDown } from 'lucide-react';

function CreateCourse() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [courseData, setCourseData] = useState({
    title: '',
    description: '',
    category: '',
    level: 'beginner',
    price: 0,
    lessons: []
  });

  const [currentLesson, setCurrentLesson] = useState({
    title: '',
    description: '',
    videoUrl: '',
    duration: 0,
    order: 0
  });

  const categories = ['Programming', 'Web Development', 'Data Science', 'Business', 'Design', 'Marketing', 'Other'];

  const handleCourseChange = (e) => {
    setCourseData({
      ...courseData,
      [e.target.name]: e.target.value
    });
  };

  const handleLessonChange = (e) => {
    setCurrentLesson({
      ...currentLesson,
      [e.target.name]: e.target.value
    });
  };

  const addLesson = () => {
    if (!currentLesson.title) {
      toast.error('Please enter lesson title');
      return;
    }
    
    setCourseData({
      ...courseData,
      lessons: [...courseData.lessons, { ...currentLesson, order: courseData.lessons.length + 1 }]
    });
    
    setCurrentLesson({
      title: '',
      description: '',
      videoUrl: '',
      duration: 0,
      order: 0
    });
    
    toast.success('Lesson added successfully');
  };

  const removeLesson = (index) => {
    const updatedLessons = courseData.lessons.filter((_, i) => i !== index);
    updatedLessons.forEach((lesson, i) => {
      lesson.order = i + 1;
    });
    setCourseData({
      ...courseData,
      lessons: updatedLessons
    });
  };

  const moveLesson = (index, direction) => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= courseData.lessons.length) return;
    
    const lessons = [...courseData.lessons];
    [lessons[index], lessons[newIndex]] = [lessons[newIndex], lessons[index]];
    lessons.forEach((lesson, i) => {
      lesson.order = i + 1;
    });
    
    setCourseData({
      ...courseData,
      lessons
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!courseData.title || !courseData.description || !courseData.category) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    if (courseData.lessons.length === 0) {
      toast.error('Please add at least one lesson');
      return;
    }
    
    setLoading(true);
    
    try {
      const res = await axios.post('http://localhost:5000/api/courses', courseData);
      toast.success('Course created successfully!');
      navigate(`/courses/${res.data._id}`);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || 'Failed to create course');
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== 'instructor') {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
            <p className="text-gray-600">Only instructors can create courses.</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-800">
              <h1 className="text-2xl font-bold text-white">Create New Course</h1>
              <p className="text-blue-100 mt-1">Share your knowledge with students</p>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Course Details */}
              <div>
                <h2 className="text-xl font-semibold mb-4">Course Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Course Title *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={courseData.title}
                      onChange={handleCourseChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter course title"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description *
                    </label>
                    <textarea
                      name="description"
                      value={courseData.description}
                      onChange={handleCourseChange}
                      rows="4"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Describe what students will learn"
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Category *
                      </label>
                      <select
                        name="category"
                        value={courseData.category}
                        onChange={handleCourseChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      >
                        <option value="">Select category</option>
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Level *
                      </label>
                      <select
                        name="level"
                        value={courseData.level}
                        onChange={handleCourseChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Price ($)
                      </label>
                      <input
                        type="number"
                        name="price"
                        value={courseData.price}
                        onChange={handleCourseChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0 for free"
                        min="0"
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Lessons */}
              <div>
                <h2 className="text-xl font-semibold mb-4">Course Lessons</h2>
                
                {/* Add Lesson Form */}
                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                  <h3 className="font-medium mb-3">Add New Lesson</h3>
                  <div className="space-y-3">
                    <input
                      type="text"
                      name="title"
                      value={currentLesson.title}
                      onChange={handleLessonChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Lesson title *"
                    />
                    <textarea
                      name="description"
                      value={currentLesson.description}
                      onChange={handleLessonChange}
                      rows="2"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Lesson description"
                    />
                    <input
                      type="url"
                      name="videoUrl"
                      value={currentLesson.videoUrl}
                      onChange={handleLessonChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Video URL (YouTube, Vimeo, etc.)"
                    />
                    <input
                      type="number"
                      name="duration"
                      value={currentLesson.duration}
                      onChange={handleLessonChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Duration (minutes)"
                    />
                    <button
                      type="button"
                      onClick={addLesson}
                      className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Lesson</span>
                    </button>
                  </div>
                </div>
                
                {/* Lessons List */}
                {courseData.lessons.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-medium">Lessons ({courseData.lessons.length})</h3>
                    {courseData.lessons.map((lesson, index) => (
                      <div key={index} className="border rounded-lg p-4 bg-white">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <span className="text-sm font-medium text-gray-500">Lesson {index + 1}</span>
                              <h4 className="font-semibold">{lesson.title}</h4>
                            </div>
                            {lesson.description && (
                              <p className="text-sm text-gray-600 mb-2">{lesson.description}</p>
                            )}
                            {lesson.videoUrl && (
                              <p className="text-xs text-blue-600 truncate">Video: {lesson.videoUrl}</p>
                            )}
                            {lesson.duration > 0 && (
                              <p className="text-xs text-gray-500">{lesson.duration} minutes</p>
                            )}
                          </div>
                          <div className="flex space-x-2">
                            {index > 0 && (
                              <button
                                type="button"
                                onClick={() => moveLesson(index, 'up')}
                                className="p-1 text-gray-500 hover:text-blue-600"
                              >
                                <MoveUp className="h-4 w-4" />
                              </button>
                            )}
                            {index < courseData.lessons.length - 1 && (
                              <button
                                type="button"
                                onClick={() => moveLesson(index, 'down')}
                                className="p-1 text-gray-500 hover:text-blue-600"
                              >
                                <MoveDown className="h-4 w-4" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => removeLesson(index)}
                              className="p-1 text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Submit */}
              <div className="flex justify-end space-x-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create Course'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default CreateCourse;