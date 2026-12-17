import { useState } from 'react'
import './termo.css'

const COR = { H: '#efeaff', C: '#8a84a8', O: '#fb7185', N: '#60a5fa', Cl: '#4ade80' }
const RAIO = { H: 13, C: 19, O: 18, N: 18, Cl: 21 }
const ESC = { H: '#a894f5', C: '#2f2a48', O: '#a3102f', N: '#1c3fae', Cl: '#117a3a' }
const nf = n => n.toLocaleString('pt-BR')
const sinal = n => (n > 0 ? '+' : n < 0 ? '−' : '') + nf(Math.abs(n))

/* Moléculas: centro c e átomos [id, elemento, dx, dy]. Bonds: [átomo, átomo, ordem, kJ/mol, rótulo].
   Energias de ligação médias, como nas tabelas das provas. */
const RX = [
  { nome: 'Cloro + hidrogênio', eq: 'H₂ + Cl₂ → 2 HCl',
    vida: 'Assim se fabrica o ácido clorídrico usado na indústria e, diluído, na limpeza pesada.',
    enem: 'Quebrou 679 kJ, formou 862 kJ: sobraram 183 kJ, que saem como calor.',
    R: [{ c: [85, 75], a: [['H1', 'H', -28, 0], ['H2', 'H', 28, 0]] }, { c: [85, 175], a: [['Cl1', 'Cl', -32, 0], ['Cl2', 'Cl', 32, 0]] }],
    P: [{ c: [515, 75], a: [['H1', 'H', -34, 0], ['Cl1', 'Cl', 34, 0]] }, { c: [515, 175], a: [['H2', 'H', -34, 0], ['Cl2', 'Cl', 34, 0]] }],
    Q: [['H1', 'H2', 1, 436, 'H–H'], ['Cl1', 'Cl2', 1, 243, 'Cl–Cl']],
    F: [['H1', 'Cl1', 1, 431, 'H–Cl'], ['H2', 'Cl2', 1, 431, 'H–Cl']] },
  { nome: 'Queima do metano', eq: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O',
    vida: 'É o gás natural queimando no fogão. A chama azul é a energia sobrando.',
    enem: 'Repare: são 6 ligações quebradas e 6 formadas, mas as formadas (C=O e O–H) são mais fortes.',
    R: [{ c: [110, 80], a: [['C', 'C', 0, 0], ['H1', 'H', 0, -38], ['H2', 'H', 38, 0], ['H3', 'H', 0, 38], ['H4', 'H', -38, 0]] },
      { c: [60, 205], a: [['O1', 'O', -26, 0], ['O2', 'O', 26, 0]] }, { c: [150, 205], a: [['O3', 'O', -26, 0], ['O4', 'O', 26, 0]] }],
    P: [{ c: [500, 65], a: [['O1', 'O', -44, 0], ['C', 'C', 0, 0], ['O3', 'O', 44, 0]] },
      { c: [445, 170], a: [['O2', 'O', 0, 0], ['H1', 'H', -28, 22], ['H2', 'H', 28, 22]] }, { c: [545, 170], a: [['O4', 'O', 0, 0], ['H3', 'H', -28, 22], ['H4', 'H', 28, 22]] }],
    Q: [['C', 'H1', 1, 413, 'C–H'], ['C', 'H2', 1, 413, 'C–H'], ['C', 'H3', 1, 413, 'C–H'], ['C', 'H4', 1, 413, 'C–H'], ['O1', 'O2', 2, 498, 'O=O'], ['O3', 'O4', 2, 498, 'O=O']],
    F: [['C', 'O1', 2, 799, 'C=O'], ['C', 'O3', 2, 799, 'C=O'], ['O2', 'H1', 1, 463, 'O–H'], ['O2', 'H2', 1, 463, 'O–H'], ['O4', 'H3', 1, 463, 'O–H'], ['O4', 'H4', 1, 463, 'O–H']] },
  { nome: 'Raio no ar', eq: 'N₂ + O₂ → 2 NO',
    vida: 'Num relâmpago ou no motor do carro, o ar reage. Sem energia de fora, o N₂ do ar não reage.',
    enem: 'A ligação N≡N é tão forte que quebrar custa mais do que formar o NO devolve. Por isso precisa de calor: endotérmica.',
    R: [{ c: [85, 80], a: [['N1', 'N', -26, 0], ['N2', 'N', 26, 0]] }, { c: [85, 180], a: [['O1', 'O', -26, 0], ['O2', 'O', 26, 0]] }],
    P: [{ c: [515, 80], a: [['N1', 'N', -34, 0], ['O1', 'O', 34, 0]] }, { c: [515, 180], a: [['N2', 'N', -34, 0], ['O2', 'O', 34, 0]] }],
    Q: [['N1', 'N2', 3, 945, 'N≡N'], ['O1', 'O2', 2, 498, 'O=O']],
    F: [['N1', 'O1', 2, 631, 'N=O'], ['N2', 'O2', 2, 631, 'N=O']] },
]

function monta(rx) {
  const at = {}
  rx.R.forEach(m => m.a.forEach(([id, el, dx, dy]) => { at[id] = { id, el, r: [m.c[0] + dx, m.c[1] + dy] } }))
  rx.P.forEach(m => m.a.forEach(([id, , dx, dy]) => { at[id].p = [m.c[0] + dx, m.c[1] + dy] }))
  /* átomos livres: ficam a meio caminho entre onde estavam e onde vão parar, e um relaxamento afasta quem sobrepõe */
  const L = Object.values(at)
  L.forEach(a => { a.l = [a.r[0] * 0.45 + a.p[0] * 0.55, a.r[1] * 0.45 + a.p[1] * 0.55] })
  for (let k = 0; k < 80; k++) for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
    const A = L[i].l, B = L[j].l
    let dx = B[0] - A[0], dy = B[1] - A[1]
    const d = Math.hypot(dx, dy) || 0.01
    if (d < 50) { const f = (50 - d) / 2 / d; dx *= f; dy *= f; A[0] -= dx; A[1] -= dy; B[0] += dx; B[1] += dy }
  }
  L.forEach(a => { a.l[0] = Math.min(Math.max(a.l[0], 215), 385); a.l[1] = Math.min(Math.max(a.l[1], 55), 225) })
  return at
}

const OFF = { 1: [0], 2: [-3.5, 3.5], 3: [-6, 0, 6] }

function Ligacao({ p1, p2, ordem, cls, onClick, rotulo, chave }) {
  const [x1, y1] = p1, [x2, y2] = p2, d = Math.hypot(x2 - x1, y2 - y1) || 1
  const nx = -(y2 - y1) / d, ny = (x2 - x1) / d
  const ativo = !!onClick
  return (
    <g key={chave} className={`tl-lig ${cls}${ativo ? ' ativo' : ''}`} onClick={onClick} role={ativo ? 'button' : undefined} tabIndex={ativo ? 0 : undefined} aria-label={ativo ? rotulo : undefined}
      onKeyDown={e => { if (ativo && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onClick() } }}>
      <title>{rotulo}</title>
      {OFF[ordem].map(o => <line key={o} className="v" x1={x1 + nx * o} y1={y1 + ny * o} x2={x2 + nx * o} y2={y2 + ny * o} />)}
      <line className="hit" x1={x1} y1={y1} x2={x2} y2={y2} />
    </g>
  )
}

export default function TermoLab() {
  const [i, setI] = useState(0)
  const [feitas, setFeitas] = useState([])
  const [palpite, setPalpite] = useState(null)
  const [pops, setPops] = useState([])
  const rx = RX[i], at = monta(rx)
  const Q = rx.Q.map((b, n) => ({ k: 'Q' + n, b })), F = rx.F.map((b, n) => ({ k: 'F' + n, b }))
  const feita = k => feitas.includes(k)
  const qOk = Q.filter(x => feita(x.k)).length, fOk = F.filter(x => feita(x.k)).length
  const fase = qOk < Q.length ? 'quebrar' : fOk < F.length ? 'formar' : 'fim'
  const soma = l => l.reduce((s, x) => s + x.b[3], 0)
  const gasto = soma(Q.filter(x => feita(x.k))), voltou = soma(F.filter(x => feita(x.k)))
  const dh = soma(Q) - soma(F), saldo = gasto - voltou
  const estagio = a => (F.filter(x => x.b.slice(0, 2).includes(a.id)).every(x => feita(x.k)) ? 'p' : Q.filter(x => x.b.slice(0, 2).includes(a.id)).every(x => feita(x.k)) ? 'l' : 'r')
  const pos = a => a[estagio(a)]
  const vai = n => { setI(n); setFeitas([]); setPalpite(null) }

  const clica = (k, b, tipo) => {
    if (feita(k) || fase !== (tipo === 'Q' ? 'quebrar' : 'formar')) return
    const [x1, y1] = pos(at[b[0]]), [x2, y2] = pos(at[b[1]]), id = Math.random()
    setFeitas(v => [...v, k])
    setPops(v => [...v, { id, x: (x1 + x2) / 2, y: (y1 + y2) / 2 - 16, t: `${tipo === 'Q' ? '+' : '−'}${b[3]} kJ`, q: tipo === 'Q' }])
    setTimeout(() => setPops(v => v.filter(p => p.id !== id)), 1500)
  }

  /* gráfico do saldo de energia, passo a passo */
  const vmax = soma(Q), vmin = Math.min(0, dh), n = Q.length + F.length
  const xs = s => 36 + 264 * s / n, ys = v => 22 + (vmax - v) / (vmax - vmin) * 164
  let acc = 0
  const pts = [[0, 0, null]].concat(feitas.map((k, s) => { const b = (k[0] === 'Q' ? rx.Q : rx.F)[+k.slice(1)]; acc += k[0] === 'Q' ? b[3] : -b[3]; return [s + 1, acc, k[0]] }))

  const acertou = palpite && (palpite === 'exo') === (dh < 0)
  const texto = fase === 'quebrar' ? `1 · Quebre as ligações dos reagentes (${qOk}/${Q.length})` : fase === 'formar' ? `2 · Forme as ligações dos produtos (${fOk}/${F.length})` : 'Reação completa'

  return (
    <section className="tl">
      <p className="tl-intro">Toda reação é um desmonta-e-monta. <b>Desmontar</b> as ligações antigas custa energia. <b>Montar</b> as novas devolve energia. O ΔH é só o saldo dessa conta. Faça com as próprias mãos.</p>
      <div className="tl-abas">{RX.map((r, k) => <button key={r.nome} aria-pressed={k === i} onClick={() => vai(k)}><i>0{k + 1}</i><b>{r.nome}</b><small>{r.eq}</small></button>)}</div>
      <p className="tl-vida">{rx.vida}</p>

      <div className="tl-palpite">
        {palpite === null && feitas.length === 0
          ? <><span>Antes de começar, qual é o seu palpite?</span><button onClick={() => setPalpite('exo')}>Libera calor</button><button onClick={() => setPalpite('endo')}>Absorve calor</button></>
          : palpite && <span>Seu palpite: <b>{palpite === 'exo' ? 'libera calor' : 'absorve calor'}</b>{fase === 'fim' && (acertou ? ' · acertou!' : ' · errou, e tudo bem: olhe a conta abaixo.')}</span>}
      </div>

      <div className="tl-palco" data-fase={fase}>
        <div className="tl-topo"><span className={`tl-fase ${fase}`}>{texto}</span><span className="tl-eq">{rx.eq}</span><button onClick={() => vai(i)}>Recomeçar</button></div>
        <svg viewBox="0 0 600 260" role="group" aria-label="Átomos da reação química">
          <defs>{Object.keys(COR).map(e => <radialGradient key={e} id={`ga-${e}`} cx=".35" cy=".3" r=".85"><stop offset="0" stopColor="#fff" /><stop offset=".35" stopColor={COR[e]} /><stop offset="1" stopColor={ESC[e]} /></radialGradient>)}</defs>
          {[200, 400].map(x => <line key={x} className="tl-div" x1={x} y1="34" x2={x} y2="250" />)}
          {[['REAGENTES', 100], ['ÁTOMOS LIVRES', 300], ['PRODUTOS', 500]].map(([t, x]) => <text key={t} className="tl-zona" x={x} y="22" textAnchor="middle">{t}</text>)}
          {Q.filter(x => !feita(x.k)).map(({ k, b }) => <Ligacao key={k + i} chave={k} ordem={b[2]} cls="q" p1={pos(at[b[0]])} p2={pos(at[b[1]])} rotulo={`Quebrar ${b[4]}: gasta ${b[3]} kJ`} onClick={fase === 'quebrar' ? () => clica(k, b, 'Q') : null} />)}
          {F.map(({ k, b }) => {
            const p1 = pos(at[b[0]]), p2 = pos(at[b[1]]), ok = feita(k)
            if (!ok && fase !== 'formar') return null
            return <Ligacao key={`${k}${i}${p1}${p2}`} ordem={b[2]} cls={ok ? 'f ok' : 'f'} p1={p1} p2={p2} rotulo={`Formar ${b[4]}: libera ${b[3]} kJ`} onClick={ok ? null : () => clica(k, b, 'F')} />
          })}
          {Object.values(at).map(a => { const [x, y] = pos(a), r = RAIO[a.el]; return (
            <g key={a.id + i} className="tl-atomo" style={{ transform: `translate(${x}px,${y}px)` }}>
              <circle r={r * 2} fill={COR[a.el]} opacity=".13" /><circle r={r} fill={`url(#ga-${a.el})`} /><ellipse cx={-r / 3} cy={-r / 2.6} rx={r * 0.38} ry={r * 0.22} fill="#fff" opacity=".6" />
              <text y="4.5" textAnchor="middle" fill={a.el === 'H' ? '#1c1436' : '#fff'}>{a.el}</text>
            </g>) })}
          {pops.map(p => <text key={p.id} className={`tl-pop ${p.q ? 'q' : 'f'}`} x={p.x} y={p.y} textAnchor="middle">{p.t}</text>)}
        </svg>
        <p className="tl-dica">{fase === 'quebrar' ? 'Clique nas ligações brilhantes para rompê-las.' : fase === 'formar' ? 'Os átomos estão soltos. Clique nas ligações pontilhadas para formar os produtos.' : ''}</p>
      </div>

      <div className="tl-med">
        <div className="g"><small>Energia gasta para quebrar</small><b>{nf(gasto)} <em>kJ</em></b><span className="bar"><i style={{ width: `${gasto / soma(Q) * 100}%` }} /></span></div>
        <div className="f"><small>Energia devolvida ao formar</small><b>{nf(voltou)} <em>kJ</em></b><span className="bar"><i style={{ width: `${voltou / soma(F) * 100}%` }} /></span></div>
        <div className={`s ${fase === 'fim' ? (dh < 0 ? 'exo' : 'endo') : ''}`}><small>{fase === 'fim' ? 'ΔH da reação' : 'Saldo até agora'}</small><b>{sinal(fase === 'fim' ? dh : saldo)} <em>kJ</em></b></div>
      </div>

      <div className="tl-baixo">
        <div className="tl-card">
          <h3>Saldo de energia a cada passo</h3>
          <svg viewBox="0 0 390 210" aria-label="Gráfico do saldo de energia">
            <line className="zero" x1="36" x2="300" y1={ys(0)} y2={ys(0)} />
            <text className="eixo" x="36" y={ys(0) - 6}>energia dos reagentes</text>
            <polyline points={pts.map(([s, v]) => `${xs(s)},${ys(v)}`).join(' ')} />
            {pts.map(([s, v, t]) => <circle key={s} cx={xs(s)} cy={ys(v)} r="5" className={t === 'Q' ? 'q' : t === 'F' ? 'f' : 'z'} />)}
            {fase === 'fim' && <g className="fim"><line x1="318" x2="318" y1={ys(0)} y2={ys(dh)} /><text x="326" y={(ys(0) + ys(dh)) / 2 + 4}>ΔH</text></g>}
          </svg>
          <p>Sobe ao quebrar, desce ao formar. Terminou abaixo da linha? A energia saiu do sistema.</p>
        </div>
        <div className="tl-card">
          <h3>Tabela de energias de ligação</h3>
          <ul className="tl-tab">
            {Q.map(({ k, b }) => <li key={k} className={feita(k) ? 'q on' : 'q'}><i>quebra</i><span>{b[4]}</span><b>{b[3]} kJ</b></li>)}
            {F.map(({ k, b }) => <li key={k} className={feita(k) ? 'f on' : 'f'}><i>forma</i><span>{b[4]}</span><b>{b[3]} kJ</b></li>)}
          </ul>
        </div>
      </div>

      {fase === 'fim' && (
        <div className={`tl-fim ${dh < 0 ? 'exo' : 'endo'}`}>
          <h3>{dh < 0 ? 'Exotérmica: liberou calor' : 'Endotérmica: absorveu calor'}</h3>
          <pre>ΔH = ligações quebradas − ligações formadas{'\n'}ΔH = {nf(soma(Q))} − {nf(soma(F))} = {sinal(dh)} kJ</pre>
          <p>{rx.enem}</p>
          <button className="tl-prox" onClick={() => vai((i + 1) % RX.length)}>Próxima reação →</button>
        </div>
      )}
    </section>
  )
}
