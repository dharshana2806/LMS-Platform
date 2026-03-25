const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Course = require('./models/Course');
const User = require('./models/User');

dotenv.config();

const seedCourses = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Get an instructor user (you need at least one instructor in the database)
    const instructor = await User.findOne({ role: 'instructor' });
    if (!instructor) {
      console.log('No instructor found. Please create an instructor account first.');
      process.exit(1);
    }

    const sampleCourses = [
      {
        title: 'React for Beginners',
        description: 'Learn React from scratch with hooks, components, and state management.',
        instructor: instructor._id,
        category: 'Web Development',
        level: 'beginner',
        price: 0,
        lessons: [
          {
            title: 'Introduction to React',
            description: 'What is React and why use it?',
            videoUrl: 'https://youtu.be/example1',
            order: 1
          },
          {
            title: 'JSX and Components',
            description: 'Understanding JSX and functional components.',
            order: 2
          }
        ]
      },
      {
        title: 'Node.js Masterclass',
        description: 'Build scalable backend applications with Node.js and Express.',
        instructor: instructor._id,
        category: 'Backend',
        level: 'intermediate',
        price: 0,
        lessons: [
          {
            title: 'Node.js Fundamentals',
            description: 'Event loop, modules, and package management.',
            order: 1
          },
          {
            title: 'Express.js Routing',
            description: 'Create REST APIs with Express.',
            order: 2
          }
        ]
      },
      {
        title: 'Python for Data Science',
        description: 'Learn Python libraries like Pandas, NumPy, and Matplotlib.',
        instructor: instructor._id,
        category: 'Data Science',
        level: 'advanced',
        price: 0,
        lessons: [
          {
            title: 'Python Basics',
            description: 'Syntax, variables, and data structures.',
            order: 1
          }
        ]
      }
    ];

    await Course.deleteMany({}); // Clear existing courses (optional)
    await Course.insertMany(sampleCourses);
    console.log('Sample courses added successfully');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedCourses();