import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth';

const prisma = new PrismaClient();

// @desc    Get lesson by ID
// @route   GET /api/lessons/:id
export const getLessonById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const lesson = await prisma.lesson.findUnique({
      where: { id },
      include: {
        module: {
          include: {
            subject: true,
          },
        },
      },
    });

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found',
      });
    }

    res.json({
      success: true,
      data: lesson,
    });
  } catch (error: any) {
    console.error('Get lesson error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch lesson',
    });
  }
};

// @desc    Mark lesson as complete
// @route   POST /api/lessons/:id/complete
export const markLessonComplete = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated',
      });
    }

    // Check if lesson exists
    const lesson = await prisma.lesson.findUnique({
      where: { id },
    });

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found',
      });
    }

    // Create or update progress
    const progress = await prisma.progress.upsert({
      where: {
        userId_lessonId: {
          userId,
          lessonId: id,
        },
      },
      update: {
        completed: true,
        completedAt: new Date(),
      },
      create: {
        userId,
        lessonId: id,
        completed: true,
        completedAt: new Date(),
      },
    });

    res.json({
      success: true,
      message: 'Lesson marked as complete',
      data: progress,
    });
  } catch (error: any) {
    console.error('Mark complete error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to mark lesson as complete',
    });
  }
};

// @desc    Get next/previous lessons
// @route   GET /api/lessons/:id/navigation
export const getLessonNavigation = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const currentLesson = await prisma.lesson.findUnique({
      where: { id },
      include: {
        module: {
          include: {
            lessons: {
              orderBy: { order: 'asc' },
            },
          },
        },
      },
    });

    if (!currentLesson) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found',
      });
    }

    const lessons = currentLesson.module.lessons;
    const currentIndex = lessons.findIndex((l) => l.id === id);

    const previousLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
    const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

    res.json({
      success: true,
      data: {
        previous: previousLesson,
        next: nextLesson,
      },
    });
  } catch (error: any) {
    console.error('Get navigation error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch navigation',
    });
  }
};
