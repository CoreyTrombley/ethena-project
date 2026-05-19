const loaded = new Set<string>()

export function loadGoogleFont(fontName: string): void {
  if (typeof document === 'undefined') return
  if (loaded.has(fontName)) return
  loaded.add(fontName)
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fontName)}:wght@400;600;700&display=swap`
  document.head.appendChild(link)
}
