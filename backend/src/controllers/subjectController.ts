import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth';

const prisma = new PrismaClient();

// @desc    Get subject with modules and lessons
// @route   GET /api/subjects/:id
export const getSubjectById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const subject = await prisma.subject.findUnique({
      where: { id },
      include: {
        course: true,
        modules: {
          orderBy: { order: 'asc' },
          include: {
            lessons: {
              orderBy: { order: 'asc' },
            },
          },
        },
      },
    });

    if (!subject) {
      return res.status(404).json({
        success: false,
        message: 'Subject not found',
      });
    }

    res.json({
      success: true,
      data: subject,
    });
  } catch (error: any) {
    console.error('Get subject error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch subject',
    });
  }
};

// @desc    Get user progress for a subject
// @route   GET /api/subjects/:id/progress
export const getSubjectProgress = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated',
      });
    }

    const subject = await prisma.subject.findUnique({
      where: { id },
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
    });

    if (!subject) {
      return res.status(404).json({
        success: false,
        message: 'Subject not found',
      });
    }

    // Calculate progress
    let totalLessons = 0;
    let completedLessons = 0;

    subject.modules.forEach((module) => {
      module.lessons.forEach((lesson) => {
        totalLessons++;
        if (lesson.progress.length > 0 && lesson.progress[0].completed) {
          completedLessons++;
        }
      });
    });

    const percentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    res.json({
      success: true,
      data: {
        totalLessons,
        completedLessons,
        percentage,
      },
    });
  } catch (error: any) {
    console.error('Get subject progress error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch progress',
    });
  }
};
