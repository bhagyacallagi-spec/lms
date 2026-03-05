import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Hash password for demo users
  const hashedPassword = await bcrypt.hash('password123', 10);

  // Create sample users
  const user1 = await prisma.user.upsert({
    where: { email: 'student@example.com' },
    update: {},
    create: {
      email: 'student@example.com',
      name: 'John Student',
      password: hashedPassword,
      role: 'STUDENT',
      avatar: 'https://ui-avatars.com/api/?name=John+Student&background=6366f1&color=fff',
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'instructor@example.com' },
    update: {},
    create: {
      email: 'instructor@example.com',
      name: 'Jane Instructor',
      password: hashedPassword,
      role: 'INSTRUCTOR',
      avatar: 'https://ui-avatars.com/api/?name=Jane+Instructor&background=ec4899&color=fff',
    },
  });

  console.log('✅ Users created');

  // Create Course 1: Web Development
  const course1 = await prisma.course.create({
    data: {
      title: 'Full Stack Web Development Bootcamp',
      description: 'Learn modern web development from scratch. Build real-world projects and become a professional developer.',
      thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
      instructor: 'Jane Instructor',
      subjects: {
        create: [
          {
            title: 'Introduction to Web Development',
            description: 'Get started with web development fundamentals',
            order: 1,
            modules: {
              create: [
                {
                  title: 'Getting Started',
                  order: 1,
                  lessons: {
                    create: [
                      {
                        title: 'Welcome to the Course',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
                        duration: 180,
                        order: 1,
                      },
                      {
                        title: 'How the Web Works',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=RsRIE5kqGqU',
                        duration: 420,
                        order: 2,
                      },
                      {
                        title: 'Setting Up Your Development Environment',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=HaJ6b7VnXyI',
                        duration: 600,
                        order: 3,
                      },
                    ],
                  },
                },
                {
                  title: 'HTML Fundamentals',
                  order: 2,
                  lessons: {
                    create: [
                      {
                        title: 'HTML Basics - Tags and Attributes',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=kUMe1FH4CHE',
                        duration: 720,
                        order: 1,
                      },
                      {
                        title: 'Forms and Input Elements',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=fNcJuPIZ2WE',
                        duration: 540,
                        order: 2,
                      },
                      {
                        title: 'Semantic HTML',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=kGW8Al_cga4',
                        duration: 480,
                        order: 3,
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            title: 'CSS & Responsive Design',
            description: 'Master CSS and build responsive layouts',
            order: 2,
            modules: {
              create: [
                {
                  title: 'CSS Basics',
                  order: 1,
                  lessons: {
                    create: [
                      {
                        title: 'CSS Selectors and Properties',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=1PnVor36_5Q',
                        duration: 660,
                        order: 1,
                      },
                      {
                        title: 'Box Model Explained',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=rIO5326FgPE',
                        duration: 420,
                        order: 2,
                      },
                      {
                        title: 'Flexbox Layout',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=fYq5PXgSsbE',
                        duration: 540,
                        order: 3,
                      },
                      {
                        title: 'CSS Grid Mastery',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=jV8B24rSN5o',
                        duration: 600,
                        order: 4,
                      },
                    ],
                  },
                },
                {
                  title: 'Responsive Design',
                  order: 2,
                  lessons: {
                    create: [
                      {
                        title: 'Media Queries',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=2SLMMvbKoUw',
                        duration: 480,
                        order: 1,
                      },
                      {
                        title: 'Mobile-First Design',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=srvUrASNj0s',
                        duration: 420,
                        order: 2,
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            title: 'JavaScript Programming',
            description: 'Learn JavaScript from basics to advanced concepts',
            order: 3,
            modules: {
              create: [
                {
                  title: 'JavaScript Basics',
                  order: 1,
                  lessons: {
                    create: [
                      {
                        title: 'Variables and Data Types',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=W6NZfCO5SIk',
                        duration: 540,
                        order: 1,
                      },
                      {
                        title: 'Functions and Scope',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=xUI5Tsl2JpY',
                        duration: 600,
                        order: 2,
                      },
                      {
                        title: 'Arrays and Objects',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v/oigfaZ5ApsM',
                        duration: 660,
                        order: 3,
                      },
                    ],
                  },
                },
                {
                  title: 'Advanced JavaScript',
                  order: 2,
                  lessons: {
                    create: [
                      {
                        title: 'Closures and Prototypes',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com?v=vytzLlY_wmU',
                        duration: 720,
                        order: 1,
                      },
                      {
                        title: 'Async/Await and Promises',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=ZYb_ZU8LNxs',
                        duration: 540,
                        order: 2,
                      },
                      {
                        title: 'ES6+ Features',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=ncwDvrm8Izg',
                        duration: 600,
                        order: 3,
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  });

  console.log('✅ Course 1 created: Full Stack Web Development Bootcamp');

  // Create Course 2: Python for Data Science
  const course2 = await prisma.course.create({
    data: {
      title: 'Python for Data Science and Machine Learning',
      description: 'Master Python programming and dive into data science and ML algorithms',
      thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800',
      instructor: 'Dr. Sarah Chen',
      subjects: {
        create: [
          {
            title: 'Python Fundamentals',
            description: 'Learn Python programming from scratch',
            order: 1,
            modules: {
              create: [
                {
                  title: 'Getting Started with Python',
                  order: 1,
                  lessons: {
                    create: [
                      {
                        title: 'Installing Python and Jupyter',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=Z1Yd7upQsXY',
                        duration: 420,
                        order: 1,
                      },
                      {
                        title: 'Python Syntax Basics',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=kqtD5dpn9C8',
                        duration: 540,
                        order: 2,
                      },
                    ],
                  },
                },
                {
                  title: 'Data Structures in Python',
                  order: 2,
                  lessons: {
                    create: [
                      {
                        title: 'Lists and Tuples',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=HdLIMoQkXFA',
                        duration: 480,
                        order: 1,
                      },
                      {
                        title: 'Dictionaries and Sets',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=DaQtph_v8aw',
                        duration: 510,
                        order: 2,
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            title: 'Data Analysis with Pandas',
            description: 'Master data manipulation and analysis',
            order: 2,
            modules: {
              create: [
                {
                  title: 'Introduction to Pandas',
                  order: 1,
                  lessons: {
                    create: [
                      {
                        title: 'Pandas DataFrames',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=vmEHCJofslg',
                        duration: 600,
                        order: 1,
                      },
                      {
                        title: 'Data Cleaning Techniques',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=KdmzOl85t_g',
                        duration: 540,
                        order: 2,
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  });

  console.log('✅ Course 2 created: Python for Data Science and Machine Learning');

  // Create Course 3: UI/UX Design
  const course3 = await prisma.course.create({
    data: {
      title: 'Complete UI/UX Design Masterclass',
      description: 'Learn to design beautiful user interfaces and experiences',
      thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
      instructor: 'Alex Designer',
      subjects: {
        create: [
          {
            title: 'Design Fundamentals',
            description: 'Learn the basics of good design',
            order: 1,
            modules: {
              create: [
                {
                  title: 'Introduction to UI/UX',
                  order: 1,
                  lessons: {
                    create: [
                      {
                        title: 'What is UI vs UX?',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=JcjOWMVlL0E',
                        duration: 360,
                        order: 1,
                      },
                      {
                        title: 'Design Thinking Process',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=ImhjjVx5yHg',
                        duration: 480,
                        order: 2,
                      },
                    ],
                  },
                },
                {
                  title: 'Visual Design Principles',
                  order: 2,
                  lessons: {
                    create: [
                      {
                        title: 'Color Theory',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=8teDnpacDFU',
                        duration: 540,
                        order: 1,
                      },
                      {
                        title: 'Typography Basics',
                        type: 'VIDEO',
                        videoUrl: 'https://www.youtube.com/watch?v=h9hJW6ZRLHE',
                        duration: 480,
                        order: 2,
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  });

  console.log('✅ Course 3 created: Complete UI/UX Design Masterclass');

  // Create some progress records for the first user
  const firstSubject = await prisma.subject.findFirst({
    where: { courseId: course1.id },
    include: { modules: { include: { lessons: true } } },
  });

  if (firstSubject && firstSubject.modules[0]) {
    const firstLesson = firstSubject.modules[0].lessons[0];
    if (firstLesson) {
      await prisma.progress.create({
        data: {
          userId: user1.id,
          lessonId: firstLesson.id,
          completed: true,
          completedAt: new Date(),
        },
      });

      const secondLesson = firstSubject.modules[0].lessons[1];
      if (secondLesson) {
        await prisma.progress.create({
          data: {
            userId: user1.id,
            lessonId: secondLesson.id,
            completed: false,
          },
        });
      }
    }
  }

  // Enroll user1 in course1
  await prisma.enrollment.create({
    data: {
      userId: user1.id,
      courseId: course1.id,
    },
  });

  console.log('✅ Progress and enrollments created');

  console.log('\n🎉 Database seeding completed successfully!');
  console.log('\n📧 Test accounts:');
  console.log('   Email: student@example.com');
  console.log('   Password: password123\n');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
