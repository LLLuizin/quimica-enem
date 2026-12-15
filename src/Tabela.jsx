import { useState } from 'react'
import { E, FAM, distribuir, camadas, sup } from './elementos.js'

function Bohr({ p, n, ne }) {
  const cam = camadas(distribuir(ne)), passo = Math.min(14, 88 / (cam.length + 1.2)), tot = p + n
  return (
    <svg viewBox="-110 -110 220 220" className="bohr" role="img" aria-label="Átomo em camadas">
      {cam.map((q, i) => { const R = 20 + (i + 1) * passo * 0.95; return <g key={i}><circle r={R} fill="none" stroke="#8b5cf666" strokeWidth="1.2" />{Array.from({ length: q }, (_, k) => { const a = k / q * 6.283 + i; return <circle key={k} cx={Math.cos(a) * R} cy={Math.sin(a) * R} r={q > 18 ? 2.8 : 4} fill="#4f8bff" stroke="#fff" strokeWidth="1" /> })}</g> })}
      {tot > 40 ? <circle r="19" fill="#d5546a" stroke="#fff" strokeWidth="1.5" /> : Array.from({ length: tot }, (_, k) => { const a = k * 2.4, d = 3.4 * Math.sqrt(k + 1); return <circle key={k} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r="3.4" fill={k < p ? '#ff5f6d' : '#b9b6c9'} stroke="#171130" strokeWidth=".6" /> })}
    </svg>
  )
}

const ESTADO = { Gás: '#4fc3f7', Líquido: '#ff9f43', Sólido: '#8b7fd0', Desconhecido: '#3a3556' }
export function Tabela() {
  const [mapa, setMapa] = useState('fam')
  const [sel, setSel] = useState(E[25])
  const cor = e => {
    if (mapa === 'fam') return FAM(e)[1]
    if (mapa === 'estado') return ESTADO[e.estado]
    if (!e.en) return '#3a3556'
    const t = (e.en - 0.7) / 3.3
    return `hsl(${270 - t * 40} 75% ${22 + t * 45}%)`
  }
  const pos = e => (e.f ? { gridColumn: e.z - (e.z < 72 ? 54 : 86), gridRow: e.z < 72 ? 9 : 10 } : { gridColumn: e.g, gridRow: e.p })
  const d = distribuir(sel.z)
  const legenda = mapa === 'fam' ? [...new Map(E.map(e => FAM(e)).map(f => [f[0], f[1]]))] : mapa === 'estado' ? Object.entries(ESTADO) : []
  return (
    <>
      <div className="abas">{[['fam', 'Famílias'], ['en', 'Eletronegatividade'], ['estado', 'Estado a 25 °C']].map(([k, t]) => <button key={k} aria-pressed={mapa === k} onClick={() => setMapa(k)}>{t}</button>)}</div>
      <div className="tp-rolagem"><div className="tp">
        {E.map(e => <button key={e.z} style={{ ...pos(e), background: cor(e) }} className={sel.z === e.z ? 'sel' : ''} onClick={() => setSel(e)} aria-label={e.n}><small>{e.z}</small><b>{e.s}</b></button>)}
        <span className="faixa" style={{ gridColumn: 3, gridRow: 6 }}>57-71</span><span className="faixa" style={{ gridColumn: 3, gridRow: 7 }}>89-103</span>
      </div></div>
      <div className="legenda">{legenda.map(([t, c]) => <span key={t}><i style={{ background: c }} />{t}</span>)}</div>
      {mapa === 'en' && <p className="dica">Mais claro, mais eletronegativo: aumenta para a direita e para cima (flúor é o campeão). Em cinza, sem valor definido.</p>}
      <div className="ficha">
        <Bohr p={sel.z} n={Math.round(sel.m) - sel.z} ne={sel.z} />
        <div>
          <h3>{sel.n} ({sel.s}), número atômico {sel.z}</h3>
          <p><b>{FAM(sel)[0]}</b>{sel.f ? '' : `, grupo ${sel.g}`}, {sel.p}º período, {sel.estado.toLowerCase()} a 25 °C</p>
          <p>Massa atômica {sel.m.toLocaleString('pt-BR')}{sel.m % 1 === 0 && sel.z > 42 && !sel.en ? '' : ''} u. Eletronegatividade: {sel.en ? sel.en.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : 'sem valor'}</p>
          <p>Distribuição: {d.map(([o, q]) => o + sup(q)).join(' ')}</p>
          <p className="onde"><b>Onde aparece:</b> {sel.onde}.</p>
        </div>
      </div>
    </>
  )
}

export { Montador } from './MontadorAtomo.jsx'
export { Ligacao } from './LigacaoAnim.jsx'
