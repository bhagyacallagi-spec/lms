export interface User {
  id: string;
  email: string;
  name: string;
  role: 'STUDENT' | 'INSTRUCTOR' | 'ADMIN';
  avatar?: string;
  createdAt?: string;
}

export interface Course {
  id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  instructor: string;
  subjects?: Subject[];
  totalLessons?: number;
  progress?: number;
}

export interface Subject {
  id: string;
  courseId: string;
  title: string;
  description?: string;
  order: number;
  modules: Module[];
  course?: Course;
}

export interface Module {
  id: string;
  subjectId: string;
  title: string;
  order: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  type: 'VIDEO' | 'TEXT' | 'QUIZ';
  videoUrl?: string;
  content?: string;
  duration?: number; // in seconds
  order: number;
  completed?: boolean;
  module?: Module;
}

export interface Progress {
  id: string;
  userId: string;
  lessonId: string;
  completed: boolean;
  completedAt?: string;
  lesson?: Lesson;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
    refreshToken: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}
