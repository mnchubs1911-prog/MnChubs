import { create } from 'zustand';

export const useThemeStore = create((set) => ({
  theme: 'light',

  initializeTheme: () => {
    window.document.documentElement.classList.remove('dark');
    set({ theme: 'light' });
  },
}));
