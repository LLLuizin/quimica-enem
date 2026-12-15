import { useEffect, useRef, useState } from 'react'
import { scrollToTopSmooth } from './smooth.js'

const mq = q => typeof window !== 'undefined' && window.matchMedia(q).matches
const reducedMotion = () => mq('(prefers-reduced-motion: reduce)')
const finePointer = () => mq('(hover: hover) and (pointer: fine)')

export const pad = n => String(n).padStart(2, '0')

/* Scroll reveal: entra uma vez, quando o elemento cruza a viewport.
   v: 'up' | 'left' | 'right' | 'zoom' | 'mask' (títulos usam mask por padrão). */
export function Reveal({ as: Tag = 'div', v, delay = 0, className = '', style, children, ...rest }) {
  const variant = v || (Tag === 'h2' ? 'mask' : 'up')
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reducedMotion() || !('IntersectionObserver' in window)) { setShown(true); return }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} data-v={variant} className={`reveal${shown ? ' in' : ''} ${className}`.trim()} style={{ '--d': `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  )
}

/* Botão magnético: o campo de atração é maior que o botão. */
export function Magnetic({ children, strength = 0.38, className = '', ...props }) {
  const field = useRef(null)
  const btn = useRef(null)
  const label = useRef(null)
  const enabled = useRef(false)
  const raf = useRef(0)

  useEffect(() => { enabled.current = finePointer() && !reducedMotion() }, [])
  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const move = e => {
    if (!enabled.current) return
    const { clientX, clientY } = e
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const r = btn.current.getBoundingClientRect()
      const dx = clientX - (r.left + r.width / 2)
      const dy = clientY - (r.top + r.height / 2)
      btn.current.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`
      label.current.style.transform = `translate3d(${dx * strength * 0.45}px, ${dy * strength * 0.45}px, 0)`
    })
  }
  const leave = () => {
    cancelAnimationFrame(raf.current)
    btn.current.style.transform = ''
    label.current.style.transform = ''
  }

  return (
    <span ref={field} className="mag-field" onMouseMove={move} onMouseLeave={leave}>
      <button ref={btn} className={`btn ${className}`.trim()} {...props}>
        <span ref={label} className="btn-label">{children}</span>
      </button>
    </span>
  )
}

/* Card com spotlight que segue o cursor e, opcionalmente, inclinação 3D. */
export function Card({ as: Tag = 'div', tilt = false, className = '', children, ...props }) {
  const ref = useRef(null)
  const raf = useRef(0)
  const enabled = useRef(false)

  useEffect(() => { enabled.current = finePointer() && !reducedMotion() }, [])
  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const move = e => {
    if (!enabled.current) return
    const { clientX, clientY } = e
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = clientX - r.left
      const y = clientY - r.top
      el.style.setProperty('--mx', `${x}px`)
      el.style.setProperty('--my', `${y}px`)
      if (tilt) {
        el.style.setProperty('--rx', `${((0.5 - y / r.height) * 9).toFixed(2)}deg`)
        el.style.setProperty('--ry', `${((x / r.width - 0.5) * 11).toFixed(2)}deg`)
      }
    })
  }
  const leave = () => {
    cancelAnimationFrame(raf.current)
    const el = ref.current
    if (!el || !tilt) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <Tag ref={ref} className={`card${tilt ? ' tilt' : ''} ${className}`.trim()} onMouseMove={move} onMouseLeave={leave} {...props}>
      {children}
    </Tag>
  )
}

export const Mark = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 3h6M10 3v6L5 19a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 19l-5-10V3" />
    <path d="M7.5 15h9" />
  </svg>
)

export const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

/* Escuta o scroll (já suavizado pelo Lenis) com throttle por frame. */
function useScroll(cb) {
  useEffect(() => {
    let raf = 0
    const run = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      cb(window.scrollY, max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(run) }
    run()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
}

/* Nav sticky: compacta ao rolar e mostra o progresso de leitura. */
export function Nav({ onHome }) {
  const [scrolled, setScrolled] = useState(false)
  const bar = useRef(null)
  useScroll((y, p) => {
    setScrolled(y > 24)
    if (bar.current) bar.current.style.transform = `scaleX(${p})`
  })
  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <button className="brand" onClick={onHome}><Mark /> Lab do Bairro</button>
      <span className="nav-sub">Química para o ENEM</span>
      <span className="progress" ref={bar} aria-hidden="true" />
    </nav>
  )
}

/* Botão de voltar ao topo, com anel de progresso. */
export function BackToTop() {
  const [show, setShow] = useState(false)
  const ring = useRef(null)
  const C = 2 * Math.PI * 20
  useScroll((y, p) => {
    setShow(y > 520)
    if (ring.current) ring.current.style.strokeDashoffset = String(C * (1 - p))
  })
  return (
    <button className={`totop${show ? ' show' : ''}`} aria-label="Voltar ao topo" tabIndex={show ? 0 : -1} onClick={scrollToTopSmooth}>
      <svg className="ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle className="trk" cx="24" cy="24" r="20" />
        <circle className="prg" ref={ring} cx="24" cy="24" r="20" strokeDasharray={C} strokeDashoffset={C} />
      </svg>
      <svg className="up" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  )
}
