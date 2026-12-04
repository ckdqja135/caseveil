import { createContext, useContext } from 'react'

export type Theme = 'system' | 'light' | 'dark'

/** Reader settings kept in this browser and changed from the settings window or in place. */
export interface Prefs {
  /** Illustrations: scenes, evidence pictures, covers. Off also hides faces. */
  images: boolean
  setImages: (on: boolean) => void
  /** The face switch on its own; faces show only when this and `images` are both on. */
  faces: boolean
  setFaces: (on: boolean) => void
  theme: Theme
  setTheme: (theme: Theme) => void
}

export const PrefsContext = createContext<Prefs>({
  images: true,
  setImages: () => {},
  faces: true,
  setFaces: () => {},
  theme: 'system',
  setTheme: () => {},
})

export const usePrefs = () => useContext(PrefsContext)
