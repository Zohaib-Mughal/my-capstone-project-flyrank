import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

// Load environment variables
dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for Seeding...');

    // Clear existing users to avoid unique email conflicts
    await User.deleteMany({});
    console.log('Existing users cleared.');

    // Create the sample user profile
    const sampleUser = await User.create({
      name: 'Zohaib Munir',
      email: 'zohaib.munir@example.com',
      phone: '+92 300 0000000',
      location: 'Islamabad, Pakistan',
      links: {
        github: 'https://github.com/zohaib',
        linkedin: 'https://linkedin.com/in/zohaib',
        portfolio: 'https://zohaib-portfolio.vercel.app'
      },
      skills: [
        'JavaScript', 'React.js', 'React Native', 'Node.js', 
        'Express.js', 'SQL Server', 'MongoDB', 'Tailwind CSS', 'Git'
      ],
      baseExperience: [
        {
          company: 'Mercurial Minds',
          role: 'Web Development Intern',
          startDate: new Date('2025-07-01'),
          endDate: new Date('2025-10-31'),
          current: false,
          rawBullets: [
            'Built responsive React.js components for frontend web applications.',
            'Developed CRUD interfaces and user management modules.',
            'Collaborated with the team to ensure responsive and accessible UI design.'
          ]
        }
      ],
      baseProjects: [
        {
          title: 'BIIT Connect (Campus Management)',
          techStack: ['React Native', 'Node.js', 'Express.js', 'SQL Server', 'Socket.io'],
          description: 'Developed a real-time campus communication and academic management application for students and faculty.',
        },
        {
          title: 'Full-Stack Expense Tracker',
          techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
          description: 'Built and deployed a personal finance application with RESTful APIs, hosted on Vercel and Render.',
        },
        {
          title: 'Task & User Management System',
          techStack: ['React', 'Tailwind CSS v4', 'React Router'],
          description: 'Created a responsive task manager featuring role-based access control and local storage operations.',
        }
      ]
    });

    console.log('\n✅ Database Seeded Successfully!');
    console.log('-----------------------------------');
    console.log(`USE THIS USER ID FOR YOUR API TEST: ${sampleUser._id}`);
    console.log('-----------------------------------\n');

    process.exit(0);
  } catch (error) {
    console.error(`Seeding Error: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();