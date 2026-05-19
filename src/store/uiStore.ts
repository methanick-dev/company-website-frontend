import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UIState {
  darkMode: boolean
  toggleDarkMode: () => void
}

// Helper to get initial dark mode state from localStorage
const getInitialDarkMode = (): boolean => {
  try {
    const stored = localStorage.getItem('ui-store')
    if (stored) {
      const parsed = JSON.parse(stored)
      return parsed.state?.darkMode === true
    }
  } catch {
    // ignore
  }
  return false
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      darkMode: getInitialDarkMode(),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
    }),
    { name: 'ui-store' }
  )
)