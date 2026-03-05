import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth';

const prisma = new PrismaClient();

// @desc    Get user's course progress
// @route   GET /api/progress/course/:courseId
export const getCourseProgress = async (req: AuthRequest, res: Response) => {
  try {
    const { courseId } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated',
      });
    }

    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        subjects: {
          include: {
            modules: {
              include: {
                lessons: {
                  include: {
                    progress: {
                      where: { userId },
                    },
                  },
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

    // Calculate overall progress
    let totalLessons = 0;
    let completedLessons = 0;

    course.subjects.forEach((subject) => {
      subject.modules.forEach((module) => {
        module.lessons.forEach((lesson) => {
          totalLessons++;
          if (lesson.progress.length > 0 && lesson.progress[0].completed) {
            completedLessons++;
          }
        });
      });
    });

    const percentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    res.json({
      success: true,
      data: {
        courseId: course.id,
        courseTitle: course.title,
        totalLessons,
        completedLessons,
        percentage,
      },
    });
  } catch (error: any) {
    console.error('Get course progress error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch course progress',
    });
  }
};

// @desc    Get continue learning lessons
// @route   GET /api/progress/continue
export const getContinueLearning = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated',
      });
    }

    // Get incomplete lessons that user has started or should continue
    const progress = await prisma.progress.findMany({
      where: {
        userId,
        completed: false,
      },
      include: {
        lesson: {
          include: {
            module: {
              include: {
                subject: {
                  include: {
                    course: true,
                  },
                },
              },
            },
          },
        },
      },
      take: 5,
      orderBy: {
        updatedAt: 'desc',
      },
    });

    res.json({
      success: true,
      data: progress.map((p) => ({
        lesson: p.lesson,
        progress: p,
      })),
    });
  } catch (error: any) {
    console.error('Get continue learning error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch continue learning lessons',
    });
  }
};
