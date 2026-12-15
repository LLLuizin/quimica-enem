import { useEffect, useRef, useState } from 'react'
import { E, metal, valencia, carga, sup, sub } from './elementos.js'

const liso = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x) }
const mix = (a, b, t) => a + (b - a) * t
const AZUL = '#58a6ff', AMAR = '#ffd35c'

function Cena({ cfg }) {
  const ref = useRef(null), estado = useRef(cfg), mar = useRef(null)
  estado.current = cfg
  useEffect(() => {
    const cv = ref.current, g = cv.getContext('2d')
    let raf, t0 = performance.now()
    mar.current = Array.from({ length: 34 }, () => ({ x: Math.random() * 600, y: 40 + Math.random() * 260, a: Math.random() * 6.28 }))
    const brilho = (x, y, R, cor, a) => {
      const gr = g.createRadialGradient(x, y, 0, x, y, R)
      gr.addColorStop(0, cor + Math.round(a * 255).toString(16).padStart(2, '0')); gr.addColorStop(1, cor + '00')
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill()
    }
    const nucleo = (x, y, r, cor, sim) => {
      const gr = g.createRadialGradient(x - r / 3, y - r / 3, 2, x, y, r)
      gr.addColorStop(0, '#fff'); gr.addColorStop(0.35, cor); gr.addColorStop(1, '#140e28')
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill()
      g.fillStyle = '#fff'; g.font = `800 ${r * 0.85}px Manrope, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(sim, x, y + 1)
    }
    const eletron = (x, y, cor) => { brilho(x, y, 16, cor, 0.6); g.fillStyle = cor; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.2; g.stroke() }
    const texto = (t, x, y, cor = '#fff', tam = 16) => { g.fillStyle = cor; g.font = `700 ${tam}px Manrope, sans-serif`; g.textAlign = 'center'; g.fillText(t, x, y) }
    const loop = now => {
      const c = estado.current, w = cv.clientWidth, h = cv.clientHeight, k = devicePixelRatio || 1, T = (now - t0) / 1000
      if (cv.width !== Math.round(w * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k) }
      const e = Math.min(w / 600, h / 340)
      g.setTransform(k * e, 0, 0, k * e, k * (w - 600 * e) / 2, k * (h - 340 * e) / 2)
      g.clearRect(-200, -200, 1000, 800); g.globalCompositeOperation = 'source-over'
      const t = c.t, cy = 170
      if (c.tipo === 'met') {
        const bat = liso(t * 3)
        g.fillStyle = '#1b1438'; g.fillRect(0, 0, 600, 340)
        for (let i = 0; i < 18; i++) { const x = 90 + (i % 6) * 84, y = 85 + Math.floor(i / 6) * 85; brilho(x, y, 46, '#8b5cf6', 0.35); nucleo(x, y, 21, i % 2 ? '#c64a86' : '#6d4fd8', (i % 2 ? c.B : c.A).s + '⁺') }
        mar.current.forEach(p => {
          p.a += (Math.random() - 0.5) * 0.7; p.x += Math.cos(p.a) * 1.3 + t * 3.4; p.y += Math.sin(p.a) * 1.3
          if (p.x > 610) p.x = -10; if (p.x < -10) p.x = 610; p.y = Math.max(20, Math.min(320, p.y))
          eletron(p.x, p.y, AZUL)
        })
        if (bat > 0.02) { g.fillStyle = '#ff5f6d'; g.fillRect(0, 130, 12, 80); g.fillStyle = '#3ecf8e'; g.fillRect(588, 130, 12, 80); texto('−', 40, 175, '#ff5f6d', 28); texto('+', 560, 175, '#3ecf8e', 28) }
        texto(t < 0.05 ? 'Elétrons livres vagam em todas as direções' : 'Com a bateria ligada, o mar de elétrons flui: corrente elétrica', 300, 330, '#ffd35c', 14)
      } else if (c.tipo === 'nobre') {
        brilho(300, cy, 120, '#7aa5c9', 0.4); nucleo(300, cy, 30, '#7aa5c9', c.A.s)
        for (let i = 0; i < 8; i++) eletron(300 + Math.cos(T + i * 0.785) * 70, cy + Math.sin(T + i * 0.785) * 70, AZUL)
        texto('Camada de valência completa: nada a ganhar, perder ou dividir', 300, 320, '#ffd35c', 14)
      } else {
        const ion = c.tipo === 'ion', e1 = liso(t), s = liso((t - (ion ? 0.5 : 0.55)) / 0.35)
        const d = mix(330, ion ? 170 : 150, e1) + (ion && s === 1 ? Math.sin(T * 5) * 2 : 0)
        const xa = 300 - d / 2, xb = 300 + d / 2
        const Ra = ion ? 74 - 26 * s : 74, Rb = ion ? 74 + 10 * s : 74
        g.globalCompositeOperation = 'lighter'
        brilho(xa, cy, Ra * 1.3, c.A.cor, 0.5); brilho(xb, cy, Rb * 1.3, c.B.cor, 0.5)
        g.globalCompositeOperation = 'source-over'
        const orbita = (cx, ring, i, n, fase) => { const a = T * 1.5 + i * 6.283 / Math.max(1, n) + fase; return [cx + Math.cos(a) * ring, cy + Math.sin(a) * ring * 0.92] }
        const tr = ion ? Math.min(carga(c.m), carga(c.am)) : 0
        const livresA = ion ? Math.max(0, c.nA - tr) : c.nA - c.k, livresB = ion ? c.nB : c.nB - c.k
        for (let i = 0; i < livresA; i++) eletron(...orbita(xa, Ra - 10, i, c.nA, 0), AZUL)
        for (let i = 0; i < livresB + (ion ? Math.round(tr * s) : 0); i++) eletron(...orbita(xb, Rb - 10, i, c.nB + tr, 2), AMAR)
        if (ion) for (let i = 0; i < tr; i++) {
          if (s > 0.98) break
          const [ax, ay] = orbita(xa, Ra - 10, i + livresA, c.nA, 0), [bx, by] = orbita(xb, Rb - 10, 0, 1, 3)
          eletron(mix(ax, bx, s), mix(ay, by, s) - Math.sin(Math.PI * s) * 60, AZUL)
        }
        if (!ion) for (let j = 0; j < c.k; j++) for (const lado of [0, 1]) {
          const phi = T * 2.2 + j * 3.1416 / c.k + lado * 3.1416, den = 1 + Math.sin(phi) ** 2
          const lx = 300 + c.desloc * s + (d / 2 + 22) * Math.cos(phi) / den * 1.05, ly = cy + 34 * Math.sin(phi) * Math.cos(phi) / den * 2 + (j - (c.k - 1) / 2) * 10
          const [rx, ry] = orbita(lado ? xb : xa, 60, j + (lado ? livresB : livresA), lado ? c.nB : c.nA, 0)
          eletron(mix(rx, lx, s), mix(ry, ly, s), lado ? AMAR : AZUL)
        }
        nucleo(xa, cy, 26, ion && s > 0.5 ? '#4d3a99' : '#6d4fd8', c.A.s); nucleo(xb, cy, 26, ion && s > 0.5 ? '#a73a69' : '#d24f86', c.B.s)
        if (ion && s > 0.55) { texto(sup(carga(c.m)).replace('¹', '') + '⁺', xa, cy - 44, '#9ec0ff', 20); texto(sup(carga(c.am)).replace('¹', '') + '⁻', xb, cy - 44, '#ff9fc0', 20) }
        if (ion && s > 0.9) { g.strokeStyle = '#ffffff99'; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(xa + 40, cy + 66); g.lineTo(xb - 40, cy + 66); g.stroke(); g.setLineDash([]); texto('atração elétrica', 300, cy + 90, '#fff', 14) }
        if (!ion && s > 0.8 && Math.abs(c.dif) > 0.4) { texto(c.dif > 0 ? 'δ+' : 'δ−', xa, cy + 62, c.dif > 0 ? '#9ec0ff' : '#ff9fc0', 20); texto(c.dif > 0 ? 'δ−' : 'δ+', xb, cy + 62, c.dif > 0 ? '#ff9fc0' : '#9ec0ff', 20) }
        const msg = ion ? (t < 0.45 ? 'Os átomos se aproximam' : s < 1 ? `${c.A.s} entrega ${tr} elétron${tr > 1 ? 's' : ''} para ${c.B.s}` : 'Íons formados: cátion e ânion se atraem') : t < 0.5 ? 'Os átomos se aproximam' : s < 1 ? 'As nuvens se sobrepõem e os elétrons passam a circular pelos dois' : `${c.k} par${c.k > 1 ? 'es' : ''} compartilhado${c.k > 1 ? 's' : ''}: ligação covalente${Math.abs(c.dif) > 0.4 ? ' polar' : ''}`
        texto(msg, 300, 320, '#ffd35c', 14)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <canvas ref={ref} className="lig-canvas" role="img" aria-label="Animação da ligação química" />
}

export function Ligacao() {
  const [a, setA] = useState(11), [b, setB] = useState(17), [t, setT] = useState(0)
  const x = E[a - 1], y = E[b - 1], dif = y.en - x.en, nobre = x.g === 18 || y.g === 18
  const mm = metal(x) && metal(y), im = metal(x) !== metal(y) && !nobre
  const [m, am] = metal(x) ? [x, y] : [y, x]
  const gcd = (u, v) => (v ? gcd(v, u % v) : u), cm = carga(m), cb = carga(am), k0 = gcd(cm, cb)
  const formula = m.s + (cb / k0 > 1 ? sub(cb / k0) : '') + am.s + (cm / k0 > 1 ? sub(cm / k0) : '')
  const tipo = nobre ? 'Sem ligação: gás nobre tem camada completa' : mm ? 'Ligação metálica' : im ? 'Ligação iônica' : Math.abs(dif) > 0.4 ? 'Covalente polar' : 'Covalente apolar'
  const need = e => (e.z === 1 ? 2 : 8) - valencia(e)
  const A = im ? m : x, B = im ? am : y
  const cfg = {
    t, tipo: nobre ? 'nobre' : mm ? 'met' : im ? 'ion' : 'cov', dif: im ? 0 : dif, m, am,
    A: { s: (nobre && y.g !== 18 ? y : A).s, cor: '#7c5cf0' }, B: { s: B.s, cor: '#e0508c' },
    k: Math.max(1, Math.min(3, need(x), need(y))), nA: valencia(A), nB: valencia(B), desloc: Math.max(-8, Math.min(8, dif * 9)),
  }
  if (nobre && y.g !== 18) cfg.A = { s: x.s, cor: '#7aa5c9' }
  const play = () => { setT(0); let v = 0; const id = setInterval(() => { v += 0.012; setT(Math.min(1, v)); if (v >= 1) clearInterval(id) }, 30) }
  useEffect(() => { play() }, [a, b])
  const texto = nobre ? 'Com a camada de valência completa, o átomo não precisa ganhar, perder nem compartilhar elétrons.' : mm ? 'Os átomos soltam elétrons de valência, que formam um mar em volta dos cátions. Por isso metais conduzem corrente e são maleáveis.' : im ? `${m.s} perde elétrons e ${am.s} os recebe. A atração entre cátion e ânion forma um retículo sólido, de fusão alta. Fórmula: ${formula}.` : `Os átomos compartilham pares de elétrons.${Math.abs(dif) > 0.4 ? ` ${dif > 0 ? y.s : x.s} atrai mais, então fica parcialmente negativo (δ−).` : ' Elétrons divididos por igual, sem polos.'}`
  const sel = (v, f) => <select value={v} onChange={e => f(+e.target.value)}>{E.map(e => <option key={e.z} value={e.z}>{e.z}. {e.n} ({e.s})</option>)}</select>
  return (
    <>
      <div className="sliders"><label>Átomo 1{sel(a, setA)}</label><label>Átomo 2{sel(b, setB)}</label></div>
      <div className="lig-cena">
        <Cena cfg={cfg} />
        <div className="lig-controle">
          <label>{mm ? 'Ligar a bateria' : 'Aproxime os átomos'}<input type="range" min="0" max="1" step="0.01" value={t} onChange={e => setT(+e.target.value)} /></label>
          <button onClick={play}>Repetir animação</button>
        </div>
      </div>
      <div className="lig-info"><h3>{tipo}</h3><p>{texto}</p>{!nobre && !mm && <p>Diferença de eletronegatividade: <b>{Math.abs(dif).toFixed(2).replace('.', ',')}</b></p>}
        {!im && !mm && !nobre && <p className="dica">Elétrons azuis vieram de {x.s}; amarelos, de {y.s}.</p>}</div>
    </>
  )
}
