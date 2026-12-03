import { createContext, useContext } from 'react'

/** The work screen that ESC (or the briefcase button) swaps in over everything. */
export const BossContext = createContext<{ boss: boolean; toggle: () => void }>({
  boss: false,
  toggle: () => {},
})

export const useBoss = () => useContext(BossContext)
