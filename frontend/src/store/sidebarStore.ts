import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SidebarState {
  isCollapsed: boolean;
  activeSubjectId: string | null;
  activeModuleId: string | null;
  toggleSidebar: () => void;
  setActiveSubject: (subjectId: string | null) => void;
  setActiveModule: (moduleId: string | null) => void;
}

export const useSidebarStore = create<SidebarState>()(
  persist(
    (set) => ({
      isCollapsed: false,
      activeSubjectId: null,
      activeModuleId: null,
      
      toggleSidebar: () => set((state) => ({ isCollapsed: !state.isCollapsed })),
      
      setActiveSubject: (subjectId: string | null) => set({ activeSubjectId: subjectId }),
      
      setActiveModule: (moduleId: string | null) => set({ activeModuleId: moduleId }),
    }),
    {
      name: 'sidebar-storage',
    }
  )
);
