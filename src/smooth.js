import Lenis from 'lenis'

let lenis = null

export function initSmoothScroll() {
  if (lenis || typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  lenis = new Lenis({
    duration: 1.15,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
  })

  const raf = time => { lenis.raf(time); requestAnimationFrame(raf) }
  requestAnimationFrame(raf)
}

/* Botão "voltar ao topo": sobe deslizando. */
export function scrollToTopSmooth() {
  if (lenis) lenis.scrollTo(0, { duration: 1.6 })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

/* Troca de matéria: volta ao topo sem animar, para não "rolar" por cima do conteúdo novo. */
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}
