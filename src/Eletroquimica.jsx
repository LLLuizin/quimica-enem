import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import './estequio.css'
import './bancada.css'
import './aulaviz.css'

const f = (n, d = 2) => n.toLocaleString('pt-BR', { maximumFractionDigits: d })
/* nome, potencial de redução (V), massa molar, carga do íon, cor, íon */
const MET = {
  Mg: ['Magnésio', -2.37, 24.3, 2, '#d8dbe6', 'Mg²⁺'],
  Zn: ['Zinco', -0.76, 65.4, 2, '#9aa7c2', 'Zn²⁺'],
  Fe: ['Ferro', -0.44, 55.8, 2, '#8a6f68', 'Fe²⁺'],
  Ni: ['Níquel', -0.25, 58.7, 2, '#a7b59a', 'Ni²⁺'],
  Cu: ['Cobre', 0.34, 63.5, 2, '#d8793f', 'Cu²⁺'],
  Ag: ['Prata', 0.8, 107.9, 1, '#f1f1f7', 'Ag⁺'],
}
const ELE = {
  cuso4: { nome: 'Sulfato de cobre', an: 'O₂', cat: 'Cu', ionA: 'SO₄²⁻', ionC: 'Cu²⁺', ea: '2 H₂O → O₂ + 4 H⁺ + 4 e⁻', ec: 'Cu²⁺ + 2 e⁻ → Cu' },
  nacl: { nome: 'Salmoura (NaCl)', an: 'Cl₂', cat: 'H₂', ionA: 'Cl⁻', ionC: 'Na⁺', ea: '2 Cl⁻ → Cl₂ + 2 e⁻', ec: '2 H₂O + 2 e⁻ → H₂ + 2 OH⁻' },
  agua: { nome: 'Água acidulada', an: 'O₂', cat: 'H₂', ionA: 'SO₄²⁻', ionC: 'H⁺', ea: '2 H₂O → O₂ + 4 H⁺ + 4 e⁻', ec: '2 H⁺ + 2 e⁻ → H₂' },
}

function Cena(props) {
  const host = useRef(null), estado = useRef(props)
  estado.current = props
  useEffect(() => {
    const el = host.current
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    r.setPixelRatio(Math.min(devicePixelRatio, 2)); el.appendChild(r.domElement)
    const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, 0.1, 50), g = new THREE.Group()
    cena.add(g, new THREE.HemisphereLight('#e9e2ff', '#1a1030', 2.2))
    const luz = new THREE.DirectionalLight('#ffffff', 2); luz.position.set(3, 6, 5); cena.add(luz)
    const mat = o => new THREE.MeshStandardMaterial(o)
    const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o }
    const vidro = mat({ color: '#d9d0ff', transparent: true, opacity: 0.17, side: THREE.DoubleSide, depthWrite: false })
    const agua = mat({ color: '#6f9dff', transparent: true, opacity: 0.2, depthWrite: false })
    for (const x of [-1.8, 1.8]) {
      add(new THREE.CylinderGeometry(1.2, 1.2, 2.2, 48, 1, true), vidro, x, 1.1)
      add(new THREE.CylinderGeometry(1.17, 1.17, 1.6, 48), agua, x, 0.82)
    }
    const eletrodos = [-2.1, 2.1].map(x => add(new THREE.CylinderGeometry(0.17, 0.17, 2.4, 24), mat({ metalness: 0.7, roughness: 0.3 }), x, 1.7))
    const curva = pts => new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'catmullrom', 0.15)
    const fio = curva([[-2.1, 2.9, 0], [-2.1, 3.7, 0], [0, 3.8, 0], [2.1, 3.7, 0], [2.1, 2.9, 0]])
    add(new THREE.TubeGeometry(fio, 80, 0.04, 8), mat({ color: '#e0a15c', metalness: 0.6 }))
    const ponte = curva([[-1.2, 0.8, 0], [-1.1, 2.6, 0], [0, 2.75, 0], [1.1, 2.6, 0], [1.2, 0.8, 0]])
    add(new THREE.TubeGeometry(ponte, 80, 0.17, 16), vidro)
    const visor = mat({ color: '#4c3a8c', emissive: '#ffd35c', emissiveIntensity: 0 })
    add(new THREE.SphereGeometry(0.33, 32, 16), visor, 0, 3.8)
    const cache = {}
    const tex = (txt, cor) => cache[txt + cor] || (cache[txt + cor] = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128
      const x = c.getContext('2d')
      x.fillStyle = cor; x.beginPath(); x.arc(64, 64, 60, 0, 7); x.fill()
      x.fillStyle = '#fff'; x.font = '800 42px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 64, 66)
      return new THREE.CanvasTexture(c)
    })())
    const bolas = (n, tam) => Array.from({ length: n }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial()); s.scale.setScalar(tam); g.add(s); return s })
    const pintar = (s, txt, cor) => { const m = tex(txt, cor); if (s.material.map !== m) { s.material.map = m; s.material.needsUpdate = true } }
    const eletrons = bolas(9, 0.32), sal = bolas(6, 0.32), ionsA = bolas(9, 0.38), ionsC = bolas(9, 0.38), gas = bolas(24, 0.24)
    let t = 0, fase = 0, arrasto = null, raf
    const loop = () => {
      const s = estado.current, w = el.clientWidth, h = el.clientHeight
      if (w !== r.domElement.clientWidth || h !== r.domElement.clientHeight) {
        r.setSize(w, h); cam.aspect = w / h
        cam.position.set(0, 4, Math.max(9.8, 10.5 / cam.aspect)); cam.lookAt(0, 1.9, 0); cam.updateProjectionMatrix()
      }
      t += 0.006; fase += s.fluxo * 0.004
      eletrodos.forEach((e, i) => { e.material.color.set(s.cores[i]); e.scale.x = e.scale.z = s.esp[i] })
      eletrons.forEach((o, i) => { o.visible = s.fluxo > 0; pintar(o, 'e⁻', '#2563eb'); o.position.copy(fio.getPointAt((fase + i / 9) % 1)) })
      sal.forEach((o, i) => {
        const anion = i < 3, u = (fase * 0.6 + i / 3) % 1
        o.visible = s.fluxo > 0 && s.ponte
        pintar(o, anion ? 'NO₃⁻' : 'K⁺', anion ? '#2f9e72' : '#c77d28')
        o.position.copy(ponte.getPointAt(anion ? 0.5 - u * 0.5 : 0.5 + u * 0.5))
      })
      ;[[ionsA, -1.8, s.ions[0]], [ionsC, 1.8, s.ions[1]]].forEach(([lista, cx, nome], k) => lista.forEach((o, i) => {
        const a = i * 2.4 + t * (i % 2 ? 1 : -1), raio = 0.95 * Math.sqrt((i * 0.618 + 0.1) % 1)
        pintar(o, nome, k ? '#7c3aed' : '#be3f78')
        o.position.set(cx + Math.cos(a) * raio, 0.25 + ((i * 0.377) % 1) * 1.2, Math.sin(a) * raio)
      }))
      gas.forEach((o, i) => {
        const lado = i % 2, nome = s.gas[lado]
        o.visible = !!nome && s.fluxo > 0
        if (!o.visible) return
        pintar(o, nome, '#8b87a8')
        o.position.set((lado ? 2.1 : -2.1) + Math.sin(i * 3) * 0.3, 0.6 + ((t * 1.4 + i * 0.083) % 1), Math.cos(i * 3) * 0.3)
      })
      visor.emissiveIntensity = s.brilho
      r.render(cena, cam); raf = requestAnimationFrame(loop)
    }
    loop()
    el.onpointerdown = e => { arrasto = e.clientX; el.setPointerCapture(e.pointerId) }
    el.onpointermove = e => { if (arrasto !== null) { g.rotation.y = Math.max(-0.8, Math.min(0.8, g.rotation.y + (e.clientX - arrasto) * 0.006)); arrasto = e.clientX } }
    el.onpointerup = el.onpointercancel = () => { arrasto = null }
    return () => { cancelAnimationFrame(raf); Object.values(cache).forEach(x => x.dispose()); g.traverse(o => { o.geometry?.dispose(); o.material?.dispose() }); r.dispose(); r.domElement.remove() }
  }, [])
  return <div ref={host} className="cena" role="img" aria-label="Célula eletroquímica: ânodo à esquerda e cátodo à direita" />
}

const ROTEIRO = [
  ['Pilha de Daniell', { modo: 'pilha', a: 'Zn', b: 'Cu' }, 'O zinco tem menor potencial de redução, então entrega elétrons e se desgasta. O cobre recebe e engrossa. A tensão é 0,34 − (−0,76) = 1,10 V.'],
  ['Mais voltagem', { modo: 'pilha', a: 'Mg', b: 'Ag' }, 'Quanto mais distantes os potenciais, maior a tensão. Magnésio com prata chega a 3,17 V.'],
  ['Ânodo de sacrifício', { modo: 'pilha', a: 'Mg', b: 'Fe' }, 'O magnésio se corrói no lugar do ferro. É assim que se protegem cascos de navio e tubulações.'],
  ['Cobrear um objeto', { modo: 'ele', k: 'cuso4' }, 'A fonte força a reação. O cobre se deposita no cátodo, o princípio da galvanoplastia.'],
  ['Hidrogênio verde', { modo: 'ele', k: 'agua' }, 'A água se divide em 2 volumes de H₂ para 1 de O₂. Com energia renovável, o hidrogênio é chamado de verde.'],
]

function Bancada() {
  const [c, setC] = useState({ modo: 'pilha', a: 'Zn', b: 'Cu', k: 'cuso4' })
  const [ne, setNe] = useState(0.1)
  const [amp, setAmp] = useState(5)
  const [min, setMin] = useState(30)
  const [passo, setPasso] = useState(null)
  const mudar = novo => { setC({ ...c, ...novo }); setPasso(null) }
  const pilha = c.modo === 'pilha'
  const [an, cat] = MET[c.a][1] <= MET[c.b][1] ? [c.a, c.b] : [c.b, c.a]
  const V = MET[cat][1] - MET[an][1], E = ELE[c.k], n = amp * min * 60 / 96500
  const perdida = ne / MET[an][3] * MET[an][2], ganha = ne / MET[cat][3] * MET[cat][2]
  const produto = x => x === 'Cu' ? `${f(n / 2 * 63.5)} g de Cu` : `${f(n / (x === 'O₂' ? 4 : 2) * 22.4)} L de ${x} (CNTP)`
  return (
    <>
      <div className="roteiro">
        <p>Faça os experimentos em ordem. O ânodo fica sempre à esquerda.</p>
        {ROTEIRO.map((r, i) => <button key={r[0]} aria-pressed={passo === i} onClick={() => { setC({ ...c, ...r[1] }); setPasso(i) }}>{i + 1}. {r[0]}</button>)}
        {passo !== null && <p className="porque">{ROTEIRO[passo][2]}</p>}
      </div>
      <div className="bancada">
        <div className="palco">
          <Cena ponte={pilha} cores={pilha ? [MET[an][4], MET[cat][4]] : ['#4b4863', c.k === 'cuso4' ? '#d8793f' : '#4b4863']}
            esp={pilha && V ? [1 - ne * 1.2, 1 + ne * 1.6] : [1, 1]} fluxo={pilha ? V : amp / 4}
            brilho={pilha ? V / 1.6 : 0.6} ions={pilha ? [MET[an][5], MET[cat][5]] : [E.ionA, E.ionC]}
            gas={pilha ? [null, null] : [E.an, E.cat === 'Cu' ? null : E.cat]} />
          <div className="visor"><strong>{pilha ? f(V) + ' V' : amp + ' A'}</strong><span>{pilha ? 'tensão da pilha' : 'fonte externa'}<br />{pilha ? 'ânodo (−), cátodo (+)' : 'ânodo (+), cátodo (−)'}</span></div>
        </div>
        <div className="painel">
          <div className="acoes" style={{ marginBottom: 18 }}>
            <button aria-pressed={pilha} onClick={() => mudar({ modo: 'pilha' })}>Pilha</button><button aria-pressed={!pilha} onClick={() => mudar({ modo: 'ele' })}>Eletrólise</button>
          </div>
          {pilha ? <>
            {['a', 'b'].map((x, i) => <div key={x}><h3>{i + 1}º metal</h3><div className="acoes" style={{ marginBottom: 16 }}>{Object.keys(MET).map(m => <button key={m} aria-pressed={c[x] === m} onClick={() => mudar({ [x]: m })}>{MET[m][0]}</button>)}</div></div>)}
            <label>Elétrons transferidos: {f(ne)} mol<input type="range" min="0" max="0.5" step="0.05" value={ne} onChange={e => setNe(+e.target.value)} style={{ width: '100%' }} /></label>
          </> : <>
            <div className="opcoes">{Object.entries(ELE).map(([x, v]) => <button key={x} aria-pressed={c.k === x} onClick={() => mudar({ k: x })}><b>{v.nome}</b></button>)}</div>
            <label>Corrente: {amp} A<input type="range" min="1" max="10" value={amp} onChange={e => setAmp(+e.target.value)} style={{ width: '100%' }} /></label>
            <label>Tempo: {min} min<input type="range" min="5" max="120" step="5" value={min} onChange={e => setMin(+e.target.value)} style={{ width: '100%' }} /></label>
          </>}
        </div>
        <div className="explica">
          <h3>No ânodo ocorre oxidação</h3>
          <p>{pilha ? (V ? `${an} → ${MET[an][5]} + ${MET[an][3]} e⁻` : 'Metais iguais: não há diferença de potencial, então nada acontece.') : E.ea}</p>
          <h3>No cátodo ocorre redução</h3>
          <p>{pilha ? (V ? `${MET[cat][5]} + ${MET[cat][3]} e⁻ → ${cat}` : 'Escolha dois metais diferentes.') : E.ec}</p>
        </div>
        <div className="lupa">
          <h3>Resultado</h3>
          {pilha ? <>
            <p>ΔE = {f(MET[cat][1])} − ({f(MET[an][1])}) = <b>{f(V)} V</b></p>
            {V > 0 && <><p>{MET[an][0]} consumido: <b>{f(perdida)} g</b></p><p>{MET[cat][0]} depositado: <b>{f(ganha)} g</b></p></>}
          </> : <>
            <p>Carga: {amp} × {min * 60} = {f(amp * min * 60, 0)} C</p>
            <p>Elétrons: carga ÷ 96 500 = <b>{f(n, 3)} mol</b></p>
            <p>Cátodo: <b>{produto(E.cat)}</b></p><p>Ânodo: <b>{produto(E.an)}</b></p>
          </>}
        </div>
      </div>
    </>
  )
}

const LICOES = [
  { t: 'Oxirredução: troca de elétrons', p: 'Uma reação dessas é como passar uma bola: quem entrega os elétrons oxida, quem recebe reduz. Uma coisa não acontece sem a outra. Quem oxida é o agente redutor; quem reduz é o agente oxidante.', f: 'Zn + Cu²⁺ → Zn²⁺ + Cu', enem: 'Ferrugem, respiração, bafômetro e água sanitária envolvem oxirredução.' },
  { t: 'Número de oxidação (Nox)', p: 'É a carga que o átomo teria se os elétrons ficassem com o mais eletronegativo. Se o Nox sobe, oxidou; se desce, reduziu.', conta: ['Elemento sozinho tem Nox zero.', 'O costuma ser −2 e H costuma ser +1.', 'A soma numa molécula neutra é zero.', 'Em H₂SO₄: 2(+1) + x + 4(−2) = 0, logo S = +6.'], enem: 'Nos peróxidos, como H₂O₂, o oxigênio vale −1.' },
  { t: 'Pilha: reação que gera corrente', p: 'Separando os dois metais, os elétrons são obrigados a viajar pelo fio, e essa viagem é a corrente elétrica. A ponte salina leva íons para que nenhum lado acumule carga.', f: 'ΔE = E(redução do cátodo) − E(redução do ânodo)', enem: 'Sem ponte salina a pilha para. Os elétrons vão pelo fio; os íons, pela solução.' },
  { t: 'Eletrólise: corrente que força a reação', p: 'É o caminho inverso: a reação não aconteceria sozinha, então uma fonte empurra os elétrons. Gasta energia em vez de gerar.', f: 'Q = i × t        1 mol de e⁻ = 96 500 C', conta: ['Corrente de 9,65 A por 1000 s dá 9 650 C.', 'Isso é 0,1 mol de elétrons.', 'Cu²⁺ precisa de 2 e⁻, então depositam 0,05 mol, ou 3,18 g.'], enem: 'Alumínio vem da eletrólise ígnea da bauxita, que gasta muita energia. Por isso reciclar latas compensa.' },
  { t: 'Corrosão e proteção', p: 'A ferrugem é uma pilha indesejada: ferro, água e oxigênio. Para evitar, isole o ferro (tinta, óleo) ou ligue a ele um metal que oxide antes.', enem: 'Zinco (galvanização) e magnésio protegem o ferro. Cobre encostado nele acelera a corrosão.' },
]

export default function Eletroquimica() {
  return (
    <>
      <h2>Entenda a matéria</h2>
      <div className="licoes">{LICOES.map(l => (
        <article key={l.t}>
          <h3>{l.t}</h3><p>{l.p}</p>
          {l.f && <pre>{l.f}</pre>}
          {l.conta && <><h4>Passo a passo</h4><ol>{l.conta.map(x => <li key={x}>{x}</li>)}</ol></>}
          <aside><b>Como cai no ENEM</b> {l.enem}</aside>
        </article>
      ))}</div>
      <h2 className="gap">Laboratório de eletroquímica</h2>
      <Bancada />
    </>
  )
}
