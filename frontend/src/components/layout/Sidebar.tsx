import React from 'react';
import { cn } from '@/lib/utils';
import { useSidebarStore } from '@/store/sidebarStore';
import { ChevronLeft, ChevronRight, BookOpen, Layers, FileText } from 'lucide-react';
import type { Subject, Module, Lesson } from '@/types';

interface SidebarProps {
  subjects?: Subject[];
  onSubjectClick?: (subjectId: string) => void;
  onLessonClick?: (lessonId: string) => void;
}

export function Sidebar({ subjects = [], onSubjectClick, onLessonClick }: SidebarProps) {
  const { isCollapsed, toggleSidebar, activeSubjectId, setActiveSubject } = useSidebarStore();
  
  return (
    <aside
      className={cn(
        'bg-white border-r border-gray-200 h-screen transition-all duration-300 flex flex-col',
        isCollapsed ? 'w-16' : 'w-72'
      )}
    >
      {/* Toggle Button */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        {!isCollapsed && (
          <h2 className="text-lg font-semibold text-gray-900">Course Content</h2>
        )}
        <button
          onClick={toggleSidebar}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5 text-gray-500" />
          ) : (
            <ChevronLeft className="w-5 h-5 text-gray-500" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        {!isCollapsed ? (
          <div className="space-y-2">
            {subjects.map((subject) => (
              <div key={subject.id} className="space-y-1">
                <button
                  onClick={() => {
                    setActiveSubject(activeSubjectId === subject.id ? null : subject.id);
                    onSubjectClick?.(subject.id);
                  }}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
                    activeSubjectId === subject.id
                      ? 'bg-primary-50 text-primary-700'
                      : 'hover:bg-gray-100 text-gray-700'
                  )}
                >
                  <BookOpen className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm font-medium truncate text-left">{subject.title}</span>
                </button>

                {/* Modules */}
                {activeSubjectId === subject.id && (
                  <div className="ml-4 space-y-1 mt-1">
                    {subject.modules.map((module) => (
                      <div key={module.id} className="space-y-1">
                        <div className="flex items-center gap-2 px-3 py-1.5 text-xs text-gray-600">
                          <Layers className="w-4 h-4" />
                          <span className="font-medium">{module.title}</span>
                        </div>
                        
                        {/* Lessons */}
                        {module.lessons.map((lesson) => (
                          <button
                            key={lesson.id}
                            onClick={() => onLessonClick?.(lesson.id)}
                            className={cn(
                              'w-full flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors text-sm',
                              lesson.completed
                                ? 'bg-green-50 text-green-700'
                                : 'hover:bg-gray-100 text-gray-600'
                            )}
                          >
                            <FileText className="w-4 h-4 flex-shrink-0" />
                            <span className="truncate text-left">{lesson.title}</span>
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          // Collapsed view - just icons
          <div className="space-y-2">
            {subjects.map((subject) => (
              <button
                key={subject.id}
                onClick={() => {
                  setActiveSubject(subject.id);
                  onSubjectClick?.(subject.id);
                }}
                className={cn(
                  'w-full flex items-center justify-center p-2 rounded-lg transition-colors',
                  activeSubjectId === subject.id
                    ? 'bg-primary-50 text-primary-700'
                    : 'hover:bg-gray-100 text-gray-700'
                )}
                title={subject.title}
              >
                <BookOpen className="w-5 h-5" />
              </button>
            ))}
          </div>
        )}
      </nav>
    </aside>
  );
}
