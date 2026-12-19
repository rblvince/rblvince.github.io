// Drives the screening-room details: which scene is lit, the reel counter,
// the nav state and the scroll progress. Everything degrades to a static page.

const RUNTIME_SECONDS = 6 * 60
const FPS = 24

const pad = (n: number): string => String(n).padStart(2, '0')

function timecode(fraction: number): string {
  const totalFrames = Math.round(fraction * RUNTIME_SECONDS * FPS)
  const minutes = Math.floor(totalFrames / (FPS * 60))
  const seconds = Math.floor(totalFrames / FPS) % 60
  return `${pad(minutes)}:${pad(seconds)}:${pad(totalFrames % FPS)}`
}

function watchScenes(): void {
  const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'))
  const acts = Array.from(document.querySelectorAll<HTMLElement>('[data-act]'))
  const current = document.querySelector('[data-reel-current]')
  const title = document.querySelector('[data-reel-title]')

  // A scene is one project; an act is a non-project section (method, credits).
  const light = (target: HTMLElement | null): void => {
    const index = target ? scenes.indexOf(target) : -1
    for (const s of scenes) s.dataset.lit = String(s === target)
    if (current) current.textContent = index >= 0 ? pad(index + 1) : target ? pad(scenes.length) : '00'
    if (title) title.textContent = target?.dataset.title ?? 'Titles'
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting)
      if (visible.length > 0) light(visible[visible.length - 1].target as HTMLElement)
      else if (window.scrollY < (scenes[0]?.offsetTop ?? 0)) light(null)
    },
    { rootMargin: '-45% 0px -45% 0px' },
  )
  for (const s of [...scenes, ...acts]) observer.observe(s)
}

function watchNav(): void {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('nav a[href^="#"]'))
  const byId = new Map(links.map((a) => [a.hash.slice(1), a]))

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        for (const a of links) a.removeAttribute('aria-current')
        byId.get(entry.target.id)?.setAttribute('aria-current', 'true')
      }
    },
    { rootMargin: '-40% 0px -55% 0px' },
  )
  for (const id of byId.keys()) {
    const section = document.getElementById(id)
    if (section) observer.observe(section)
  }
}

function watchProgress(): void {
  const root = document.documentElement
  const tc = document.querySelector('[data-timecode]')
  let queued = false

  const update = (): void => {
    queued = false
    const max = root.scrollHeight - root.clientHeight
    const fraction = max > 0 ? Math.min(1, window.scrollY / max) : 0
    root.style.setProperty('--progress', fraction.toFixed(4))
    if (tc) tc.textContent = timecode(fraction)
  }

  window.addEventListener(
    'scroll',
    () => {
      if (queued) return
      queued = true
      requestAnimationFrame(update)
    },
    { passive: true },
  )
  update()
}

watchScenes()
watchNav()
watchProgress()
