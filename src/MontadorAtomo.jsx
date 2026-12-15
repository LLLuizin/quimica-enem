import { useEffect, useRef, useState } from 'react'
import { E, distribuir, camadas, sup } from './elementos.js'

const COR = { p: '#ff5f6d', n: '#aeb0c4', e: '#58a6ff' }
const NOME = { p: 'próton', n: 'nêutron', e: 'elétron' }

/* Estimativa didática da faixa de estabilidade nuclear. */
function estabilidade(z, n) {
  if (z >= 84) return { ok: false, tipo: 'α', motivo: 'Núcleo grande demais: expulsa partículas alfa.' }
  const c = z + 0.0059 * z * z, faixa = 1.5 + 0.04 * z
  if (z === 43 || z === 61) return { ok: false, tipo: n > c ? 'β⁻' : 'β⁺', motivo: 'Este elemento não tem isótopo estável.' }
  if (n < c - faixa) return { ok: false, tipo: 'β⁺', motivo: 'Faltam nêutrons: um próton vira nêutron.' }
  if (n > c + faixa) return { ok: false, tipo: 'β⁻', motivo: 'Sobram nêutrons: um nêutron vira próton.' }
  return { ok: true }
}

function Cena({ conta, S }) {
  const ref = useRef(null), dados = useRef(conta)
  dados.current = conta
  useEffect(() => {
    const cv = ref.current, g = cv.getContext('2d'), st = S.current, estrelas = Array.from({ length: 70 }, () => [Math.random() * 600, Math.random() * 380, Math.random() * 6])
    let raf, t0 = performance.now(); st.t0 = t0
    const brilho = (x, y, R, cor, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, cor + Math.round(a * 255).toString(16).padStart(2, '0')); gr.addColorStop(1, cor + '00'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill() }
    const bola = (x, y, r, cor) => { const gr = g.createRadialGradient(x - r / 3, y - r / 3, 0.5, x, y, r); gr.addColorStop(0, '#fff'); gr.addColorStop(0.4, cor); gr.addColorStop(1, '#1b1033'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill() }
    const loop = now => {
      const d = dados.current, T = (now - t0) / 1000, w = cv.clientWidth, h = cv.clientHeight, k = devicePixelRatio || 1
      if (cv.width !== Math.round(w * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k) }
      const esc = Math.min(w / 600, h / 380)
      g.setTransform(k * esc, 0, 0, k * esc, k * (w - 600 * esc) / 2, k * (h - 380 * esc) / 2)
      g.clearRect(-300, -300, 1200, 1000)
      estrelas.forEach(([x, y, f]) => { g.fillStyle = `rgba(200,190,255,${0.25 + 0.25 * Math.sin(T * 2 + f)})`; g.fillRect(x, y, 1.6, 1.6) })
      // partículas que chegam ou saem
      for (const tipo of ['p', 'n', 'e']) {
        const alvo = d[tipo], pend = st.fl.filter(f => f.tipo === tipo && f.entra).length
        if (Math.abs(alvo - st['s' + tipo]) > 8) st['s' + tipo] = alvo
        else if (st['s' + tipo] + pend < alvo) { const a = Math.random() * 6.28; st.fl.push({ tipo, entra: true, a, t: T }) }
        else if (st['s' + tipo] > alvo) { st['s' + tipo]--; st.fl.push({ tipo, entra: false, a: Math.random() * 6.28, t: T }) }
      }
      const A = st.sp + st.sn, Rn = 6 * Math.cbrt(Math.max(1, A)) + 5, rn = Math.max(4.2, 9 - A * 0.03)
      const inst = !d.est.ok, tremor = inst ? 2.2 : 0.7, cam = camadas(distribuir(st.se))
      const proj = (x, y, z) => { const s = 420 / (420 + z); return [300 + x * s, 190 + y * s, s, z] }
      const girar = (x, y, z, a) => [x * Math.cos(a) - z * Math.sin(a), y, x * Math.sin(a) + z * Math.cos(a)]
      brilho(300, 190, Rn * 4, inst ? '#ff3b4f' : '#ffb04a', 0.28 + (inst ? 0.15 * Math.sin(T * 9) : 0))
      // elétrons
      const el = []
      cam.forEach((q, i) => {
        const R = 56 + i * (92 / Math.max(1, cam.length)), tilt = 0.6 + i * 0.75, vel = 1.6 / (1 + 0.3 * i)
        const ponto = th => { const [x, y, z] = girar(R * Math.cos(th), R * Math.sin(th) * Math.cos(tilt), R * Math.sin(th) * Math.sin(tilt), T * 0.2 + i); return proj(x, y, z) }
        g.strokeStyle = 'rgba(139,92,246,.3)'; g.lineWidth = 1.2; g.beginPath()
        for (let j = 0; j <= 60; j++) { const [x, y] = ponto(j / 60 * 6.283); j ? g.lineTo(x, y) : g.moveTo(x, y) } g.stroke()
        g.fillStyle = 'rgba(200,190,255,.6)'; g.font = '700 11px Manrope, sans-serif'; g.fillText('KLMNOPQ'[i], ponto(0.4)[0], ponto(0.4)[1] - 8)
        for (let j = 0; j < q; j++) for (let tr = 0; tr < 4; tr++) { const [x, y, s, z] = ponto(T * vel + j * 6.283 / q - tr * 0.09); el.push({ x, y, s, z, tr }) }
      })
      const desenhaEl = lista => lista.forEach(({ x, y, s, tr }) => { brilho(x, y, 14 * s, COR.e, 0.55 - tr * 0.12); if (!tr) bola(x, y, 4.6 * s, COR.e) })
      desenhaEl(el.filter(p => p.z > 0))
      // núcleo em 3D
      const nuc = []
      for (let i = 0; i < A; i++) {
        const r = Rn * Math.cbrt((i + 0.5) / A), th = Math.acos(1 - 2 * (i + 0.5) / A), ph = i * 2.39996 + T * 0.5
        let x = r * Math.sin(th) * Math.cos(ph), y = r * Math.cos(th), z = r * Math.sin(th) * Math.sin(ph)
        x += Math.sin(T * 17 + i * 3) * tremor; y += Math.cos(T * 19 + i * 5) * tremor
        const [X, Y, s, Z] = proj(x, y, z), prot = Math.floor((i + 1) * st.sp / A) > Math.floor(i * st.sp / A)
        nuc.push({ X, Y, s, Z, prot })
      }
      nuc.sort((a, b) => b.Z - a.Z).forEach(({ X, Y, s, prot }) => bola(X, Y, rn * s, prot ? COR.p : COR.n))
      desenhaEl(el.filter(p => p.z <= 0))
      // voos
      st.fl = st.fl.filter(f => {
        const u = (T - f.t) / 0.7, ease = u * u * (3 - 2 * u)
        if (u >= 1) { if (f.entra) st['s' + f.tipo]++; return false }
        const dist = (f.entra ? 1 - ease : ease) * 330, x = 300 + Math.cos(f.a) * dist, y = 190 + Math.sin(f.a) * dist * 0.7
        brilho(x, y, 16, COR[f.tipo], 0.5); bola(x, y, 5, COR[f.tipo]); return true
      })
      st.emit = st.emit.filter(f => {
        const u = (T - f.t) / 1.4; if (u >= 1) return false
        const x = 300 + Math.cos(f.a) * u * 320, y = 190 + Math.sin(f.a) * u * 200
        brilho(x, y, 36, '#ffd35c', 0.7 * (1 - u)); g.fillStyle = '#fff'; g.font = '800 26px Manrope, sans-serif'; g.textAlign = 'center'; g.fillText(f.tipo, x, y + 9); return true
      })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <canvas ref={ref} className="acel-canvas" role="img" aria-label="Átomo em 3D com núcleo e elétrons em órbita" />
}

export function Montador() {
  const [c, setC] = useState({ p: 6, n: 6, e: 6 })
  const S = useRef({ sp: 6, sn: 6, se: 6, fl: [], emit: [] })
  const el = E[Math.min(118, Math.max(1, c.p)) - 1], q = c.p - c.e, A = c.p + c.n, est = estabilidade(c.p, c.n)
  const mudar = (k, v, max) => setC(o => ({ ...o, [k]: Math.max(k === 'p' ? 1 : 0, Math.min(max, o[k] + v)) }))
  const ir = z => { const e = E[z - 1], novo = { p: z, n: Math.round(e.m) - z, e: z }; S.current.sp = novo.p; S.current.sn = novo.n; S.current.se = novo.e; setC(novo) }
  const decair = () => {
    const tipo = est.tipo, o = c
    const novo = tipo === 'α' ? { ...o, p: o.p - 2, n: o.n - 2 } : tipo === 'β⁻' ? { ...o, p: o.p + 1, n: o.n - 1 } : { ...o, p: o.p - 1, n: o.n + 1 }
    S.current.sp = novo.p; S.current.sn = novo.n; S.current.emit.push({ tipo, a: Math.random() * 6.28, t: (performance.now() - S.current.t0) / 1000 })
    setC(novo)
  }
  return (
    <>
      <div className="abas"><label className="rapido">Ir direto ao elemento<select value={c.p} onChange={e => ir(+e.target.value)}>{E.map(x => <option key={x.z} value={x.z}>{x.z}. {x.n} ({x.s})</option>)}</select></label></div>
      <div className="acel">
        <Cena conta={{ ...c, est }} S={S} />
        <div className="acel-nome"><h3 className="nota-iso"><sup>{A}</sup><sub>{c.p}</sub>{el.s}{q !== 0 && <sup>{Math.abs(q) > 1 ? Math.abs(q) : ''}{q > 0 ? '+' : '−'}</sup>}</h3><span>{el.n}-{A}</span></div>
        <div className={'acel-estado ' + (est.ok ? 'ok' : 'ruim')}>{est.ok ? 'Núcleo estável' : 'Núcleo instável'}</div>
      </div>
      <div className="acel-botoes">
        {['p', 'n', 'e'].map(k => (
          <div key={k} className="acel-grupo"><i style={{ background: COR[k] }} /><b>{NOME[k]}s: {c[k]}</b>
            <button onClick={() => mudar(k, 1, k === 'n' ? 180 : 118)} aria-label={'Disparar ' + NOME[k]}>Disparar +1</button>
            <button onClick={() => mudar(k, -1, 180)} aria-label={'Remover ' + NOME[k]}>Remover</button></div>
        ))}
      </div>
      <div className="acel-info">
        <p><b>{q === 0 ? 'Átomo neutro' : q > 0 ? `Cátion: perdeu ${q} elétron(s)` : `Ânion: ganhou ${-q} elétron(s)`}</b>. Número de massa A = {c.p} + {c.n} = {A}.</p>
        <p>Distribuição: {distribuir(c.e).map(([o, x]) => o + sup(x)).join(' ') || 'sem elétrons'}</p>
        {!est.ok && <p className="alerta">{est.motivo} <button onClick={decair}>Deixar decair ({est.tipo})</button></p>}
        <p className="dica">Prótons definem o elemento, nêutrons definem o isótopo e elétrons definem o íon. A estabilidade é uma estimativa didática.</p>
      </div>
    </>
  )
}
