import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth';

const prisma = new PrismaClient();

// @desc    Get all courses
// @route   GET /api/courses
export const getCourses = async (req: AuthRequest, res: Response) => {
  try {
    const courses = await prisma.course.findMany({
      include: {
        subjects: {
          include: {
            modules: {
              include: {
                lessons: true,
              },
            },
          },
        },
        _count: {
          select: {
            subjects: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Calculate total lessons for each course
    const coursesWithStats = courses.map((course: any) => {
      const totalLessons = course.subjects.reduce((acc: number, subject: any) => {
        return acc + subject.modules.reduce((sum: number, module: any) => {
          return sum + module.lessons.length;
        }, 0);
      }, 0);

      return {
        ...course,
        totalLessons,
      };
    });

    res.json({
      success: true,
      data: coursesWithStats,
    });
  } catch (error: any) {
    console.error('Get courses error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch courses',
    });
  }
};

// @desc    Get single course
// @route   GET /api/courses/:id
export const getCourseById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const course = await prisma.course.findUnique({
      where: { id },
      include: {
        subjects: {
          orderBy: { order: 'asc' },
          include: {
            modules: {
              orderBy: { order: 'asc' },
              include: {
                lessons: {
                  orderBy: { order: 'asc' },
                },
              },
            },
          },
        },
      },
    });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    res.json({
      success: true,
      data: course,
    });
  } catch (error: any) {
    console.error('Get course by ID error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch course',
    });
  }
};

// @desc    Enroll in course
// @route   POST /api/courses/:id/enroll
export const enrollInCourse = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated',
      });
    }

    // Check if course exists
    const course = await prisma.course.findUnique({
      where: { id },
    });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    // Check if already enrolled
    const existingEnrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId: id,
        },
      },
    });

    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: 'Already enrolled in this course',
      });
    }

    // Create enrollment
    const enrollment = await prisma.enrollment.create({
      data: {
        userId,
        courseId: id,
      },
    });

    res.json({
      success: true,
      message: 'Successfully enrolled in course',
      data: enrollment,
    });
  } catch (error: any) {
    console.error('Enroll error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to enroll in course',
    });
  }
};
