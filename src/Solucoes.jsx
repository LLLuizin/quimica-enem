import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import './estequio.css'
import './bancada.css'
import AulaSolucoes from './AulaSolucoes.jsx'

const f = n => n.toLocaleString('pt-BR', { maximumFractionDigits: 2 })
/* s: gramas que dissolvem em 100 g de água a 20, 40, 60 e 80 °C */
const SOL = {
  nacl: { nome: 'Sal de cozinha', form: 'NaCl', M: 58.5, s: [36, 36.6, 37.3, 38.4], part: [['Na⁺', '#a855f7'], ['Cl⁻', '#2fbf8a']] },
  kno3: { nome: 'Nitrato de potássio', form: 'KNO₃', M: 101, s: [32, 64, 110, 169], part: [['K⁺', '#f0a53a'], ['NO₃⁻', '#4f8bff']] },
  sac: { nome: 'Açúcar', form: 'C₁₂H₂₂O₁₁', M: 342, s: [204, 238, 287, 362], part: [['molécula de sacarose', '#f4f1ff']] },
}
const solub = (k, T) => { const x = (T - 20) / 20, i = Math.min(2, Math.floor(x)); return SOL[k].s[i] + (SOL[k].s[i + 1] - SOL[k].s[i]) * (x - i) }

function Cena(props) {
  const host = useRef(null), estado = useRef(props)
  estado.current = props
  useEffect(() => {
    const el = host.current
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    r.setPixelRatio(Math.min(devicePixelRatio, 2)); el.appendChild(r.domElement)
    const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, 0.1, 50), g = new THREE.Group()
    cam.position.set(0, 4.2, 9.4); cam.lookAt(0, 1.7, 0); cena.add(g)
    cena.add(new THREE.HemisphereLight('#e9e2ff', '#1a1030', 2.2))
    const luz = new THREE.DirectionalLight('#ffffff', 2); luz.position.set(4, 6, 5); cena.add(luz)
    const mat = (o, T = THREE.MeshStandardMaterial) => new T(o)
    const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o }
    const vidro = mat({ color: '#d9d0ff', transparent: true, opacity: 0.18, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false })
    add(new THREE.CylinderGeometry(1.5, 1.5, 3, 64, 1, true), vidro, 0, 1.5)
    add(new THREE.TorusGeometry(1.5, 0.035, 8, 64), mat({ color: '#c4b5fd' }), 0, 3).rotation.x = Math.PI / 2
    add(new THREE.CylinderGeometry(1.9, 2, 0.2, 64), mat({ color: '#241a45', metalness: 0.5 }), 0, -0.45)
    const agua = add(new THREE.CylinderGeometry(1.46, 1.46, 1, 64), mat({ color: '#6f9dff', transparent: true, opacity: 0.22, depthWrite: false }))
    const metal = mat({ color: '#9d97bd', metalness: 0.8, roughness: 0.3 })
    const fio = pts => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v => new THREE.Vector3(...v)), false, 'catmullrom', 0.1), 64, 0.035, 8), mat({ color: '#e0a15c', metalness: 0.6, roughness: 0.3 }))
    for (const x of [-0.8, 0.8]) add(new THREE.BoxGeometry(0.22, 2.6, 0.06), metal, x, 1.7, 0)
    fio([[-0.8, 3, 0], [-0.8, 3.95, 0], [-0.3, 3.95, 0]])
    fio([[0.3, 3.95, 0], [1.1, 3.95, 0], [1.9, 3.95, 0]])
    fio([[0.8, 3, 0], [0.8, 3.5, 0], [1.9, 3.5, 0]])
    add(new THREE.BoxGeometry(0.45, 0.8, 0.45), mat({ color: '#6d28d9' }), 2.1, 3.72, 0)
    const lampada = mat({ color: '#554d73', emissive: '#ffd35c', emissiveIntensity: 0 })
    add(new THREE.SphereGeometry(0.3, 32, 16), lampada, 0, 3.95, 0)
    const brilho = new THREE.PointLight('#ffd35c', 0); brilho.position.set(0, 4, 0.5); g.add(brilho)
    const chama = add(new THREE.ConeGeometry(0.35, 0.55, 24), mat({ color: '#ff8a3d', emissive: '#ff6a1f', transparent: true, opacity: 0.9 }), 0, -0.1)
    const grupo = (n, geo) => { const m = new THREE.InstancedMesh(geo, mat({ roughness: 0.35 }), n); g.add(m); return m }
    const texturas = {}
    const textura = (nome, cor) => texturas[nome] || (texturas[nome] = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128
      const x = c.getContext('2d')
      x.fillStyle = cor; x.beginPath(); x.arc(64, 64, 60, 0, 7); x.fill()
      x.lineWidth = 6; x.strokeStyle = '#fff'; x.stroke()
      x.fillStyle = cor === '#f4f1ff' ? '#1c1436' : '#fff'; x.font = '800 44px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'
      x.fillText(nome.startsWith('mol') ? 'C12' : nome, 64, 66)
      return new THREE.CanvasTexture(c)
    })())
    const ions = Array.from({ length: 70 }, () => { const o = new THREE.Sprite(new THREE.SpriteMaterial()); o.scale.setScalar(0.34); g.add(o); return o })
    const graos = grupo(40, new THREE.BoxGeometry(0.08, 0.08, 0.08))
    let antes = estado.current.diss + estado.current.fundo, queda = 1
    const cristais = grupo(220, new THREE.BoxGeometry(0.17, 0.17, 0.17))
    const p = new THREE.Object3D(), c = new THREE.Color()
    let t = 0, arrasto = null, raf
    const loop = () => {
      const s = estado.current, h = s.agua * 0.0068
      if (el.clientWidth !== r.domElement.clientWidth || el.clientHeight !== r.domElement.clientHeight) { r.setSize(el.clientWidth, el.clientHeight); cam.aspect = el.clientWidth / el.clientHeight; cam.updateProjectionMatrix() }
      t += 0.002 + s.temp * 0.00012
      agua.scale.y = h; agua.position.y = h / 2
      const qtd = Math.min(70, Math.ceil(s.diss / 3))
      ions.forEach((o, i) => {
        o.visible = i < qtd
        if (!o.visible) return
        const raio = 1.28 * Math.sqrt((i * 0.618) % 1), a = i * 2.39996 + t * (i % 2 ? 1 : -1)
        o.position.set(Math.cos(a) * raio, 0.2 + ((i * 0.377) % 1) * (h - 0.35) + Math.sin(t * 9 + i) * 0.07, Math.sin(a) * raio)
        const tx = textura(...s.part[i % s.part.length])
        if (o.material.map !== tx) { o.material.map = tx; o.material.needsUpdate = true }
      })
      const total = s.diss + s.fundo
      if (total > antes) queda = 0
      antes = total; queda = Math.min(1, queda + 0.015)
      graos.visible = queda < 1
      for (let i = 0; i < 40; i++) {
        p.position.set(Math.cos(i * 2.4) * 0.5 * ((i * 0.618) % 1), Math.max(h, 3.4 + (i % 8) * 0.12 - queda * 5), 0.4 + Math.sin(i * 2.4) * 0.3)
        p.updateMatrix(); graos.setMatrixAt(i, p.matrix)
      }
      graos.instanceMatrix.needsUpdate = true
      cristais.count = Math.min(220, Math.ceil(s.fundo / 1.5))
      for (let i = 0; i < cristais.count; i++) {
        const raio = 1.3 * Math.sqrt((i * 0.618) % 1), a = i * 2.39996
        p.position.set(Math.cos(a) * raio, 0.09 + Math.floor(i / 55) * 0.13, Math.sin(a) * raio); p.rotation.set(0, i, 0)
        p.updateMatrix(); cristais.setMatrixAt(i, p.matrix)
      }
      p.rotation.set(0, 0, 0)
      cristais.instanceMatrix.needsUpdate = true
      lampada.emissiveIntensity = s.luz * 2; brilho.intensity = s.luz * 14
      chama.visible = s.temp > 20; chama.scale.setScalar((s.temp - 20) / 80 + 0.4 + Math.sin(t * 60) * 0.04)
      r.render(cena, cam); raf = requestAnimationFrame(loop)
    }
    loop()
    el.onpointerdown = e => { arrasto = e.clientX; el.setPointerCapture(e.pointerId) }
    el.onpointermove = e => { if (arrasto !== null) { g.rotation.y += (e.clientX - arrasto) * 0.006; arrasto = e.clientX } }
    el.onpointerup = el.onpointercancel = () => { arrasto = null }
    return () => { cancelAnimationFrame(raf); Object.values(texturas).forEach(x => x.dispose()); g.traverse(o => { o.geometry?.dispose(); o.material?.dispose() }); r.dispose(); r.domElement.remove() }
  }, [])
  return <div ref={host} className="cena" role="img" aria-label="Béquer com partículas dissolvidas e lâmpada de teste" />
}

function Bancada() {
  const [k, setK] = useState('nacl')
  const [massa, setMassa] = useState(20)
  const [agua, setAgua] = useState(200)
  const [temp, setTemp] = useState(20)
  const [passo, setPasso] = useState(null)
  const roteiro = [
    ['Dissolver', 'nacl', 30, 200, 20, 'Os 30 g somem porque 200 mL de água aguentam até 72 g. O sal se separa em Na⁺ e Cl⁻, e a lâmpada acende.'],
    ['Passar do limite', 'nacl', 100, 200, 20, 'Só 72 g se dissolvem. Os 28 g restantes viram corpo de fundo. Colocar mais sal não deixa a solução mais concentrada.'],
    ['Aquecer', 'kno3', 170, 200, 70, 'A 20 °C caberiam só 64 g de nitrato de potássio. A 70 °C cabem quase 280 g, por isso tudo dissolve. Esfrie e veja os cristais voltarem.'],
    ['Diluir', 'nacl', 30, 400, 20, 'A massa de sal é a mesma do primeiro passo, mas a água dobrou. A concentração caiu de 150 para 75 g/L.'],
    ['Comparar açúcar', 'sac', 100, 200, 20, 'Há muito açúcar dissolvido e a lâmpada continua apagada: são moléculas inteiras, sem carga para levar a corrente.'],
  ]
  const ir = i => { const [, a, b, c, d] = roteiro[i]; setPasso(i); setK(a); setMassa(b); setAgua(c); setTemp(d) }
  const S = SOL[k], max = solub(k, temp) * agua / 100
  const diss = Math.min(massa, max), fundo = massa - diss
  const gl = diss / (agua / 1000), mol = gl / S.M, titulo = diss / (diss + agua) * 100
  const luz = k === 'sac' ? 0 : Math.min(1, mol / 3)
  const fase = massa === 0 ? ['Só água no béquer', 'Água pura quase não conduz corrente. Adicione um soluto.']
    : fundo > 0.05 ? ['Solução saturada com corpo de fundo', `A água já dissolveu o máximo possível. Sobraram ${f(fundo)} g no fundo. Aqueça ou acrescente água.`]
    : max - diss < 0.5 ? ['Solução saturada', 'Está exatamente no limite de solubilidade.']
    : ['Solução insaturada', `Ainda cabem ${f(max - diss)} g nesta temperatura.`]
  const linha = x => [20, 40, 60, 80].map((T, i) => `${40 + i * 110},${150 - SOL[x].s[i] * 0.36}`).join(' ')
  return (
    <>
    <div className="roteiro">
      <p>Faça os cinco experimentos em ordem, depois mexa à vontade.</p>
      {roteiro.map((r, i) => <button key={r[0]} aria-pressed={passo === i} onClick={() => ir(i)}>{i + 1}. {r[0]}</button>)}
      {passo !== null && <p className="porque">{roteiro[passo][5]}</p>}
    </div>
    <div className="bancada">
      <div className="palco">
        <Cena diss={diss} fundo={fundo} agua={agua} temp={temp} part={S.part} luz={luz} />
        <div className="visor"><strong>{f(gl)}</strong><span>g/L<br />{f(mol)} mol/L</span></div>
      </div>
      <div className="painel">
        <h3>1. Escolha o soluto</h3>
        <div className="opcoes">{Object.entries(SOL).map(([x, v]) => <button key={x} aria-pressed={x === k} onClick={() => { setK(x); setMassa(20) }}><b>{v.nome}</b><small>{v.form}, {v.M} g/mol</small></button>)}</div>
        <h3>2. Adicione soluto: {f(massa)} g</h3>
        <div className="acoes"><button onClick={() => setMassa(Math.min(900, massa + 5))}>+5 g</button><button onClick={() => setMassa(Math.min(900, massa + 50))}>+50 g</button><button onClick={() => setMassa(0)}>Esvaziar soluto</button></div>
        <h3 style={{ marginTop: 20 }}>3. Ajuste a água: {agua} mL</h3>
        <div className="acoes"><button onClick={() => setAgua(Math.min(400, agua + 50))}>Diluir (+50 mL)</button><button onClick={() => setAgua(Math.max(50, agua - 50))}>Evaporar (−50 mL)</button></div>
        <h3 style={{ marginTop: 20 }}>4. Temperatura: {temp} °C</h3>
        <input type="range" min="20" max="80" step="5" value={temp} onChange={e => setTemp(+e.target.value)} style={{ width: '100%', accentColor: '#8b5cf6' }} />
      </div>
      <div className="explica" aria-live="polite">
        <h3>{fase[0]}</h3><p>{fase[1]}</p>
        <p>{k === 'sac' ? 'A lâmpada fica apagada: o açúcar se dissolve em moléculas neutras, sem íons.' : diss ? 'A lâmpada acende porque o sal se separa em íons livres, que conduzem corrente.' : ''}</p>
      </div>
      <div className="lupa">
        <h3>Leitura da solução</h3>
        <p>Título em massa: <b>{f(titulo)}%</b></p>
        <p>Partículas: {S.part.map(([n, c]) => <b key={n} style={{ color: c, marginRight: 12 }}>● {n}</b>)}</p>
        <p>Os cubos no fundo são o sólido que não dissolveu. O volume da solução foi aproximado pelo volume de água.</p>
      </div>
      <div className="grafico">
        <h3>Curva de solubilidade (g por 100 g de água)</h3>
        <svg viewBox="0 0 400 180">
          {[0, 100, 200, 300].map(v => <g key={v}><line x1="34" x2="390" y1={150 - v * 0.36} y2={150 - v * 0.36} /><text x="6" y={154 - v * 0.36}>{v}</text></g>)}
          {Object.keys(SOL).map(x => <polyline key={x} points={linha(x)} style={{ stroke: SOL[x].part[0][1], opacity: x === k ? 1 : 0.25 }} />)}
          <circle cx={40 + (temp - 20) * 5.5} cy={150 - Math.min(400, massa * 100 / agua) * 0.36} r="5" style={{ fill: fundo > 0 ? '#f0506e' : '#a78bfa' }} />
          {[20, 40, 60, 80].map((T, i) => <text key={T} x={30 + i * 110} y="172">{T} °C</text>)}
        </svg>
        <p>O ponto é a sua mistura: abaixo da curva é insaturada, acima dela sobra sólido.</p>
      </div>
    </div>
    </>
  )
}

export default function Solucoes() {
  return (
    <>
      <h2>Entenda a matéria</h2>
      <AulaSolucoes />
      <h2 className="gap">Bancada de soluções</h2>
      <Bancada />
    </>
  )
}
