import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import './estequio.css'
import './bancada.css'
import './aulaviz.css'

const f = n => n.toLocaleString('pt-BR', { maximumFractionDigits: 2 })
/* especie: [fórmula, coeficiente, átomos, cor no gráfico] */
const RX = {
  no2: { nome: 'Gás marrom do smog', dh: '+57 kJ (endotérmica)', sinal: 1, K: 0.8, temps: [0, 25, 100], r: [['N₂O₄', 1, 'ONONO', '#8fb4ff']], p: [['NO₂', 2, 'ONO', '#d9822b']], ini: [30, 0] },
  haber: { nome: 'Fábrica de amônia', dh: '−92 kJ (exotérmica)', sinal: -1, K: 1.5, temps: [300, 450, 600], r: [['N₂', 1, 'NN', '#4f7bff'], ['H₂', 3, 'HH', '#e9e7f5']], p: [['NH₃', 2, 'HNHH', '#2fbf8a']], ini: [20, 60, 0] },
  hi: { nome: 'Iodeto de hidrogênio', dh: '−9 kJ (pouco exotérmica)', sinal: -0.3, K: 20, temps: [300, 450, 600], r: [['H₂', 1, 'HH', '#e9e7f5'], ['I₂', 1, 'II', '#a855f7']], p: [['HI', 2, 'HI', '#f0506e']], ini: [30, 30, 0] },
}
const COR = { H: '#d9d6ea', N: '#3567e8', O: '#e5384f', I: '#8b2fc9' }
const especies = k => [...RX[k].r, ...RX[k].p]

/* Avança a reação. A catálise acelera os dois sentidos por igual, por isso K não muda. */
function passo(k, n, vol, t, cat) {
  const R = RX[k], nr = R.r.length, nn = [...n]
  const K = R.K * Math.exp(R.sinal * t * 1.6), kf = 0.25 * Math.exp(t * 1.2) * (cat ? 5 : 1)
  for (let s = 0; s < 20; s++) {
    const c = especies(k).map((e, i) => Math.pow(Math.max(0, nn[i]) / (30 * vol), e[1]))
    const ida = c.slice(0, nr).reduce((a, b) => a * b, 1), volta = c.slice(nr).reduce((a, b) => a * b, 1)
    let x = kf * (ida - volta / K) * 30 * vol * 0.003
    const lim = lado => Math.min(...especies(k).map((e, i) => ((i < nr) === lado ? nn[i] / e[1] : Infinity))) * 0.2
    x = Math.max(-lim(false), Math.min(x, lim(true)))
    especies(k).forEach((e, i) => { nn[i] += (i < nr ? -1 : 1) * e[1] * x })
  }
  return nn
}

function Cena(props) {
  const host = useRef(null), estado = useRef(props)
  estado.current = props
  useEffect(() => {
    const el = host.current
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    r.setPixelRatio(Math.min(devicePixelRatio, 2)); el.appendChild(r.domElement)
    const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, 0.1, 100), g = new THREE.Group()
    cena.add(g); g.position.y = -2.2
    const caixa = new THREE.BoxGeometry(4.2, 1, 3)
    const gasMat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false })
    const gas = new THREE.Mesh(caixa, gasMat), arestas = new THREE.LineSegments(new THREE.EdgesGeometry(caixa), new THREE.LineBasicMaterial({ color: '#c4b5fd' }))
    const tampa = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.18, 3), new THREE.MeshBasicMaterial({ color: '#6d28d9' }))
    g.add(gas, arestas, tampa)
    const cache = {}
    const material = atomos => cache[atomos] || (cache[atomos] = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 192
      const x = c.getContext('2d'), n = atomos.length
      ;[...atomos].forEach((a, i) => {
        const px = 96 + (n === 2 ? (i - 0.5) * 70 : (i - (n - 1) / 2) * (n > 3 ? 32 : 52)), py = 96 + (n > 2 ? (i % 2 ? -24 : 20) : 0)
        x.fillStyle = COR[a]; x.beginPath(); x.arc(px, py, n > 3 ? 30 : 40, 0, 7); x.fill()
        x.lineWidth = 4; x.strokeStyle = '#140e28'; x.stroke()
        x.fillStyle = a === 'H' ? '#1c1436' : '#fff'; x.font = '800 40px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(a, px, py + 2)
      })
      return new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), alphaTest: 0.3 })
    })())
    const mols = Array.from({ length: 3 }, () => Array.from({ length: 70 }, () => {
      const s = new THREE.Sprite(); s.scale.setScalar(0.52); g.add(s)
      s.userData = { p: [Math.random(), Math.random(), Math.random()], v: [0, 1, 2].map(() => (Math.random() - 0.5) * 0.012) }
      return s
    }))
    let raf, arrasto = null
    const loop = () => {
      const s = estado.current, w = el.clientWidth, h = el.clientHeight, alt = 3.6 * s.vol / 1.5 + 0.3
      if (w !== r.domElement.clientWidth || h !== r.domElement.clientHeight) r.setSize(w, h)
      cam.aspect = w / h; cam.position.set(0, 2, Math.max(10, 11 / cam.aspect)); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix()
      gas.scale.y = arestas.scale.y = alt; gas.position.y = arestas.position.y = alt / 2; tampa.position.y = alt + 0.1
      gasMat.color.set(s.tom); gasMat.opacity = s.forca
      mols.forEach((lista, e) => lista.forEach((m, i) => {
        m.visible = e < s.tipos.length && i < Math.round(s.n[e])
        if (!m.visible) return
        m.material = material(s.tipos[e])
        const { p, v } = m.userData
        for (let d = 0; d < 3; d++) { p[d] += v[d] * (1 + s.t * 0.7); if (p[d] < 0 || p[d] > 1) { v[d] *= -1; p[d] = Math.min(1, Math.max(0, p[d])) } }
        m.position.set((p[0] - 0.5) * 3.8, 0.25 + p[1] * (alt - 0.5), (p[2] - 0.5) * 2.6)
      }))
      r.render(cena, cam); raf = requestAnimationFrame(loop)
    }
    loop()
    el.onpointerdown = e => { arrasto = e.clientX; el.setPointerCapture(e.pointerId) }
    el.onpointermove = e => { if (arrasto !== null) { g.rotation.y = Math.max(-0.8, Math.min(0.8, g.rotation.y + (e.clientX - arrasto) * 0.006)); arrasto = e.clientX } }
    el.onpointerup = el.onpointercancel = () => { arrasto = null }
    return () => { cancelAnimationFrame(raf); Object.values(cache).forEach(m => { m.map.dispose(); m.dispose() }); g.traverse(o => { if (!o.isSprite) { o.geometry?.dispose(); o.material?.dispose() } }); r.dispose(); r.domElement.remove() }
  }, [])
  return <div ref={host} className="cena" role="img" aria-label="Reator com pistão e moléculas em movimento" />
}

function Bancada() {
  const [k, setK] = useState('no2')
  const [vol, setVol] = useState(1)
  const [t, setT] = useState(0)
  const [cat, setCat] = useState(false)
  const [sim, setSim] = useState({ n: RX.no2.ini, hist: [] })
  const [aviso, setAviso] = useState('A reação começou só com reagente. Observe o produto surgir até as curvas ficarem planas.')
  useEffect(() => {
    const id = setInterval(() => setSim(s => {
      const n = passo(k, s.n, vol, t, cat)
      return { n, hist: [...s.hist.slice(-199), n.map(x => x / (30 * vol))] }
    }), 80)
    return () => clearInterval(id)
  }, [k, vol, t, cat])
  const R = RX[k], lista = especies(k), nr = R.r.length
  const dn = R.p.reduce((s, e) => s + e[1], 0) - R.r.reduce((s, e) => s + e[1], 0)
  const prod = i => Math.pow(sim.n[i] / (30 * vol), lista[i][1])
  const Q = lista.reduce((s, _, i) => (i < nr ? s / Math.max(1e-6, prod(i)) : s * prod(i)), 1), K = R.K * Math.exp(R.sinal * t * 1.6)
  const eq = Math.abs(Math.log(Math.max(1e-6, Q) / K)) < 0.08
  const trocar = x => { setK(x); setVol(1); setT(0); setCat(false); setSim({ n: RX[x].ini, hist: [] }); setAviso('Nova reação, começando só com reagentes.') }
  const comprimir = v => { setAviso(dn === 0 ? 'Há o mesmo número de mols de gás dos dois lados: mudar a pressão não desloca este equilíbrio.' : `${v < vol ? 'Aumentou' : 'Diminuiu'} a pressão: o equilíbrio vai para o lado com ${v < vol ? 'menos' : 'mais'} mols de gás.`); setVol(v) }
  const aquecer = v => { setAviso(`${v > t ? 'Aqueceu' : 'Esfriou'}: o equilíbrio favorece o sentido ${(v > t) === (R.sinal > 0) ? 'dos produtos' : 'dos reagentes'}, e K muda. A velocidade ${v > t ? 'aumenta' : 'diminui'}.`); setT(v) }
  const somar = (i, q) => { setSim(s => ({ ...s, n: s.n.map((x, j) => (j === i ? Math.max(0, Math.min(70, x + q)) : x)) })); setAviso(`${q > 0 ? 'Adicionou' : 'Retirou'} ${lista[i][0]}: o equilíbrio se desloca para ${q > 0 ? 'consumir' : 'repor'} essa substância. K continua igual.`) }
  const topo = Math.max(1, ...sim.hist.flat())
  return (
    <>
      <div className="roteiro">{Object.entries(RX).map(([x, v]) => <button key={x} aria-pressed={x === k} onClick={() => trocar(x)}>{v.nome}</button>)}
        <p className="porque"><b>{R.r.map(e => (e[1] > 1 ? e[1] + ' ' : '') + e[0]).join(' + ')} ⇌ {R.p.map(e => e[1] + ' ' + e[0]).join('')}</b>, ΔH = {R.dh}</p>
      </div>
      <div className="bancada">
        <div className="palco">
          <Cena n={sim.n} tipos={lista.map(e => e[2])} vol={vol} t={t} tom={k === 'hi' ? '#a855f7' : '#d9822b'} forca={k === 'haber' ? 0.03 : Math.min(0.55, sim.n[1] / (k === 'hi' ? 90 : 100) / vol)} />
          <div className="visor"><strong style={{ fontSize: '1.5rem' }}>{eq ? 'Em equilíbrio' : Q < K ? 'Formando produto' : 'Voltando a reagente'}</strong><span>Q = {f(Q)}<br />K = {f(K)}</span></div>
        </div>
        <div className="painel">
          <h3>Temperatura: {R.temps[t + 1]} °C</h3>
          <div className="acoes">{['Fria', 'Média', 'Quente'].map((x, i) => <button key={x} aria-pressed={t === i - 1} onClick={() => aquecer(i - 1)}>{x}</button>)}</div>
          <h3 style={{ marginTop: 18 }}>Pistão (pressão)</h3>
          <div className="acoes">{[[0.5, 'Comprimir'], [1, 'Normal'], [1.5, 'Expandir']].map(([v, x]) => <button key={x} aria-pressed={vol === v} onClick={() => comprimir(v)}>{x}</button>)}</div>
          <h3 style={{ marginTop: 18 }}>Substâncias</h3>
          {lista.map((e, i) => <div className="acoes" key={e[0]} style={{ marginBottom: 8, alignItems: 'center' }}><b style={{ width: 60 }}>{e[0]}</b><button onClick={() => somar(i, 10)}>Adicionar</button><button onClick={() => somar(i, -10)}>Retirar</button></div>)}
          <div className="acoes" style={{ marginTop: 14 }}><button className="forte" aria-pressed={cat} onClick={() => { setCat(!cat); setAviso(!cat ? 'Catalisador: chega mais rápido ao equilíbrio, mas não muda K nem o rendimento.' : 'Catalisador retirado.') }}>{cat ? 'Retirar catalisador' : 'Pôr catalisador'}</button></div>
        </div>
        <div className="explica" style={{ gridColumn: '1/-1' }} aria-live="polite"><h3>O que está acontecendo</h3><p>{aviso}</p></div>
        <div className="grafico">
          <h3>Concentração ao longo do tempo {lista.map(e => <span key={e[0]} style={{ color: e[3], marginLeft: 14 }}>● {e[0]}</span>)}</h3>
          <svg viewBox="0 0 400 160">{lista.map((e, i) => <polyline key={e[0]} style={{ stroke: e[3] }} points={sim.hist.map((h, x) => `${x * 2},${150 - h[i] / topo * 140}`).join(' ')} />)}<line x1="0" x2="400" y1="150" y2="150" /></svg>
          <p>Curvas planas não significam reação parada: ida e volta continuam na mesma velocidade. Os valores são ilustrativos.</p>
        </div>
      </div>
    </>
  )
}

const LICOES = [
  { t: 'Por que reações acontecem: colisões', p: 'As moléculas precisam bater umas nas outras, na posição certa e com energia suficiente. Essa energia mínima é a energia de ativação, como um morro que a bola precisa subir antes de descer.', diagrama: true, ex: ['Palito de fósforo: o atrito fornece a energia para começar.', 'Gás de cozinha no ar não pega fogo sozinho, sem faísca.'], enem: 'Catalisador cria outro caminho com morro menor. Ele não é consumido e não muda o ΔH.' },
  { t: 'O que muda a velocidade', p: 'Tudo que aumenta o número de colisões eficazes acelera a reação.', ex: ['Temperatura: a geladeira conserva os alimentos.', 'Superfície de contato: comprimido triturado dissolve e reage mais rápido.', 'Concentração: a brasa brilha mais quando você sopra, pois chega mais O₂.', 'Catalisador: enzimas na digestão e conversor catalítico do carro.'], enem: 'Poeira de farinha em silos pode explodir por causa da enorme superfície de contato.' },
  { t: 'Calculando a velocidade', p: 'Velocidade média é quanto se gastou ou formou dividido pelo tempo. Numa reação elementar, a lei de velocidade usa os coeficientes como expoentes.', f: 'v = |Δ concentração| ÷ Δt        v = k [A]ᵃ [B]ᵇ', ex: ['Se a concentração caiu de 0,8 para 0,2 mol/L em 3 min, a velocidade média é 0,2 mol/L por minuto.'], enem: 'Em reações com várias etapas, a mais lenta controla a velocidade.' },
  { t: 'Equilíbrio químico', p: 'Muitas reações vão e voltam. O equilíbrio é quando as duas velocidades se igualam. Imagine uma escada rolante subindo enquanto você desce no mesmo ritmo: há movimento, mas você não sai do lugar.', f: 'Kc = [produtos]ᶜ ÷ [reagentes]ᵃ', ex: ['K muito grande: quase tudo vira produto.', 'K muito pequeno: quase nada reage.', 'Q menor que K: a reação ainda avança; Q maior que K: ela volta.'], enem: 'Sólidos e líquidos puros não entram na expressão de K. Só a temperatura muda K.' },
  { t: 'Princípio de Le Chatelier', p: 'Perturbou um equilíbrio, ele reage no sentido de diminuir a perturbação.', ex: ['Refrigerante aberto: cai a pressão de CO₂ e o gás escapa.', 'Sangue: respirar rápido retira CO₂ e deixa o sangue menos ácido.', 'Esmalte dos dentes: ácidos deslocam o equilíbrio para dissolver; o flúor o protege.', 'Amônia: alta pressão favorece o produto, essencial para fertilizantes.'], enem: 'Aquecer favorece o sentido endotérmico. Catalisador e gás inerte a volume constante não deslocam.' },
]

export default function CineticaEquilibrio() {
  return (
    <>
      <h2>Entenda a matéria</h2>
      <div className="licoes">{LICOES.map(l => (
        <article key={l.t}>
          <h3>{l.t}</h3><p>{l.p}</p>
          {l.diagrama && <div style={{ textAlign: 'center' }}><svg viewBox="0 0 260 130" style={{ width: '100%', maxWidth: 420, fill: 'none', strokeWidth: 3 }}><path d="M10 70H60C100 70 100 8 130 8S160 105 200 105H250" stroke="#c084fc" /><path d="M10 70H60C100 70 100 42 130 42S160 105 200 105H250" stroke="#ffd35c" strokeDasharray="6 5" /></svg><p>Roxo: sem catalisador. Amarelo: com catalisador.</p></div>}
          {l.f && <pre>{l.f}</pre>}
          <h4>Exemplos</h4><ul>{l.ex.map(x => <li key={x}>{x}</li>)}</ul>
          <aside><b>Como cai no ENEM</b> {l.enem}</aside>
        </article>
      ))}</div>
      <h2 className="gap">Reator de equilíbrio</h2>
      <Bancada />
    </>
  )
}
