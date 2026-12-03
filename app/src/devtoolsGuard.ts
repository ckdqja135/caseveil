/**
 * Blocks the keyboard shortcuts and right-click menu that open the browser's developer tools
 * or page source. This only deters casual peeking: the browser's own menu can still open them.
 */
export function guardDevtools() {
  window.addEventListener(
    'keydown',
    (e) => {
      const mod = e.ctrlKey || e.metaKey
      const blocked =
        e.key === 'F12' ||
        (mod && e.shiftKey && ['KeyI', 'KeyJ', 'KeyC'].includes(e.code)) || // Ctrl+Shift+I/J/C, Cmd+Shift+C
        (e.metaKey && e.altKey && ['KeyI', 'KeyJ', 'KeyC', 'KeyU'].includes(e.code)) || // Cmd+Opt+I/J/C/U
        (mod && !e.shiftKey && !e.altKey && e.code === 'KeyU') // view source
      if (blocked) {
        e.preventDefault()
        e.stopPropagation()
      }
    },
    true,
  )
  window.addEventListener('contextmenu', (e) => e.preventDefault())
}
