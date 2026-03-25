const express = require('express');
const router = express.Router();
const Progress = require('../models/Progress');
const Course = require('../models/Course');
const auth = require('../middleware/auth');

// Update lesson progress
router.post('/:courseId/lesson/:lessonId', auth, async (req, res) => {
  try {
    const { completed } = req.body;
    const course = await Course.findById(req.params.courseId);
    
    if (!course) {
      return res.status(404).json({ msg: 'Course not found' });
    }
    
    let progress = await Progress.findOne({
      student: req.user.id,
      course: req.params.courseId
    });
    
    if (!progress) {
      progress = new Progress({
        student: req.user.id,
        course: req.params.courseId,
        completedLessons: []
      });
    }
    
    const lessonIndex = progress.completedLessons.findIndex(
      l => l.lessonId.toString() === req.params.lessonId
    );
    
    if (completed && lessonIndex === -1) {
      progress.completedLessons.push({
        lessonId: req.params.lessonId
      });
    } else if (!completed && lessonIndex !== -1) {
      progress.completedLessons.splice(lessonIndex, 1);
    }
    
    // Calculate overall progress
    const totalLessons = course.lessons.length;
    progress.overallProgress = totalLessons > 0
      ? (progress.completedLessons.length / totalLessons) * 100
      : 0;
    
    progress.lastAccessed = Date.now();
    await progress.save();
    
    res.json(progress);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get my progress for a course
router.get('/:courseId', auth, async (req, res) => {
  try {
    let progress = await Progress.findOne({
      student: req.user.id,
      course: req.params.courseId
    });
    
    if (!progress) {
      progress = {
        overallProgress: 0,
        completedLessons: []
      };
    }
    
    res.json(progress);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get all my progress
router.get('/my/progress', auth, async (req, res) => {
  try {
    const progress = await Progress.find({ student: req.user.id })
      .populate('course', 'title thumbnail');
    res.json(progress);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;