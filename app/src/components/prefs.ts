import { createContext, useContext } from 'react'

/** Whether illustrations (scenes, evidence, covers) are shown. Faces have their own switch. */
export const ImagesContext = createContext<{ images: boolean; setImages: (on: boolean) => void }>({
  images: true,
  setImages: () => {},
})

export const useImages = () => useContext(ImagesContext)
