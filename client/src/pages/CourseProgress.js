import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import Layout from '../components/Layout';
import { CheckCircle, Circle, ArrowLeft } from 'lucide-react';

function CourseProgress() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  const fetchData = async () => {
    try {
      const [courseRes, progressRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/courses/${courseId}`),
        axios.get(`http://localhost:5000/api/progress/${courseId}`)
      ]);
      setCourse(courseRes.data);
      setProgress(progressRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load course progress');
      setLoading(false);
    }
  };

  const toggleLessonComplete = async (lessonId, isCompleted) => {
    try {
      await axios.post(`http://localhost:5000/api/progress/${courseId}/lesson/${lessonId}`, {
        completed: !isCompleted
      });
      fetchData();
      toast.success('Progress updated!');
    } catch (err) {
      toast.error('Failed to update');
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

  const completedLessons = progress?.completedLessons?.map(l => l.lessonId) || [];
  const overallProgress = progress?.overallProgress || 0;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <a href={`/courses/${courseId}`} className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Course
        </a>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h1 className="text-2xl font-bold mb-2">{course.title}</h1>
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600">{course.lessons?.length || 0} lessons</span>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-semibold">{Math.round(overallProgress)}% Complete</span>
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 rounded-full h-2 transition-all"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow divide-y">
          {course.lessons?.map((lesson, index) => {
            const isCompleted = completedLessons.includes(lesson._id);
            return (
              <div key={lesson._id || index} className="p-6 flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center">
                    {isCompleted ? (
                      <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    ) : (
                      <Circle className="h-5 w-5 text-gray-400 mr-3" />
                    )}
                    <div>
                      <h3 className="font-semibold text-lg">{lesson.title}</h3>
                      {lesson.description && (
                        <p className="text-gray-600 mt-1">{lesson.description}</p>
                      )}
                      {lesson.videoUrl && (
                        <a
                          href={lesson.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 text-sm mt-2 inline-block hover:underline"
                        >
                          Watch Video
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => toggleLessonComplete(lesson._id, isCompleted)}
                  className={`ml-4 px-3 py-1 rounded-md text-sm ${
                    isCompleted
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {isCompleted ? 'Completed' : 'Mark Complete'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}

export default CourseProgress;