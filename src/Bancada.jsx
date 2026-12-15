import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import './bancada.css'

const f = n => n.toLocaleString('pt-BR', { maximumFractionDigits: 2 })
const ACIDOS = { hcl: ['Ácido clorídrico', 'forte, ioniza por completo', 1e7], hac: ['Ácido acético', 'fraco, o ácido do vinagre', 1.8e-5] }
const IND = {
  fen: ['Fenolftaleína', [[8.2, '#dfe6ff'], [10, '#f59ccf'], [14, '#e0338f']], [8.2, 10]],
  azul: ['Azul de bromotimol', [[6, '#e8c63a'], [7.6, '#3fae6a'], [14, '#2f6fe0']], [6, 7.6]],
  met: ['Alaranjado de metila', [[3.1, '#e0453a'], [4.4, '#f08a2c'], [14, '#efc73b']], [3.1, 4.4]],
  rep: ['Repolho roxo', [[3, '#d93a5f'], [6, '#b84fa8'], [8.5, '#6f55c9'], [12, '#2f9e72'], [14, '#d6c23c']]],
}
const corDe = (ind, p) => IND[ind][1].find(([max]) => p <= max)[1]
function calcPH(ka, ca, vb) {
  const c = ca * 25 / (25 + vb), na = 0.1 * vb / (25 + vb)
  let lo = 0, hi = 14
  for (let i = 0; i < 40; i++) { const p = (lo + hi) / 2, h = 10 ** -p; if (h + na - 1e-14 / h - ka * c / (ka + h) > 0) lo = p; else hi = p }
  return lo
}

/* Cena 3D: bureta, torneira, gota, erlenmeyer e agitador. */
function Cena({ vb, cor, aberta }) {
  const host = useRef(null)
  const estado = useRef({})
  estado.current = { vb, cor, aberta }
  useEffect(() => {
    const el = host.current
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    r.setPixelRatio(Math.min(devicePixelRatio, 2)); el.appendChild(r.domElement)
    const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, 0.1, 50), g = new THREE.Group()
    cam.position.set(0, 3.4, 9.6); cam.lookAt(0, 2.45, 0); cena.add(g)
    cena.add(new THREE.HemisphereLight('#e9e2ff', '#1a1030', 2))
    const luz = new THREE.DirectionalLight('#ffffff', 2.2); luz.position.set(4, 6, 5); cena.add(luz)
    const roxa = new THREE.PointLight('#8b5cf6', 30); roxa.position.set(-3, 2, -2); cena.add(roxa)
    const vidro = new THREE.MeshPhysicalMaterial({ color: '#d9d0ff', transparent: true, opacity: 0.2, roughness: 0.05, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false })
    const metal = new THREE.MeshStandardMaterial({ color: '#8d86ad', metalness: 0.8, roughness: 0.3 })
    const liq = new THREE.MeshStandardMaterial({ transparent: true, opacity: 0.8, roughness: 0.2 })
    const base = new THREE.MeshStandardMaterial({ color: '#b9d4ff', transparent: true, opacity: 0.55 })
    const add = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m }
    const torno = pts => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 64)
    const raio = y => 1.33 - (y - 0.12) * 0.5
    add(torno([[0, 0], [1.25, 0], [1.35, 0.12], [0.45, 1.9], [0.42, 2.4], [0.5, 2.45]]), vidro)
    add(new THREE.CylinderGeometry(2, 2.1, 0.22, 64), new THREE.MeshStandardMaterial({ color: '#241a45', metalness: 0.5, roughness: 0.4 }), 0, -0.14)
    add(new THREE.CylinderGeometry(0.24, 0.24, 1.9, 32, 1, true), vidro, 0, 4.25)
    const coluna = add(new THREE.CylinderGeometry(0.2, 0.2, 1, 32), base)
    for (let i = 0; i <= 12; i++) add(new THREE.TorusGeometry(0.245, i % 2 ? 0.004 : 0.01, 6, 32), metal, 0, 3.4 + i * 0.14).rotation.x = Math.PI / 2
    add(new THREE.CylinderGeometry(0.05, 0.025, 0.55, 16), vidro, 0, 3.02)
    const chave = add(new THREE.BoxGeometry(0.55, 0.1, 0.1), new THREE.MeshStandardMaterial({ color: '#a855f7' }), 0, 3.17, 0.08)
    add(new THREE.CylinderGeometry(0.05, 0.05, 5.6, 16), metal, -1.75, 2.75, -0.4)
    add(new THREE.BoxGeometry(1.75, 0.08, 0.08), metal, -0.9, 4.6, -0.3)
    const gota = add(new THREE.SphereGeometry(0.075, 16, 16), base)
    const mancha = add(new THREE.SphereGeometry(0.22, 24, 16), new THREE.MeshBasicMaterial({ color: '#ff5fae', transparent: true, opacity: 0 }))
    const barra = add(new THREE.CapsuleGeometry(0.07, 0.6, 4, 12), new THREE.MeshStandardMaterial({ color: '#ffffff' }), 0, 0.13)
    barra.rotation.z = Math.PI / 2
    const liquido = add(new THREE.BufferGeometry(), liq)
    let nivel = 0, ultimo = 0, queda = 1, arrasto = null, raf
    const loop = () => {
      const s = estado.current, alvo = 0.45 + s.vb * 0.016
      if (el.clientWidth !== r.domElement.clientWidth || el.clientHeight !== r.domElement.clientHeight) { r.setSize(el.clientWidth, el.clientHeight); cam.aspect = el.clientWidth / el.clientHeight; cam.updateProjectionMatrix() }
      if (Math.abs(alvo - nivel) > 0.001) {
        nivel = alvo; liquido.geometry.dispose()
        liquido.geometry = torno([[0, 0.04], [1.22, 0.04], [raio(0.12) - 0.02, 0.12], [raio(nivel) - 0.02, nivel], [0, nivel]])
      }
      if (s.vb > ultimo || (s.aberta && queda >= 1)) queda = 0
      ultimo = s.vb
      liq.color.set(s.cor)
      const resto = Math.max(0.02, 1 - s.vb / 60) * 1.8
      coluna.scale.y = resto; coluna.position.y = 3.32 + resto / 2
      chave.rotation.z = s.aberta ? Math.PI / 2 : 0
      queda = Math.min(1, queda + 0.045)
      gota.visible = queda < 0.7; gota.position.y = 2.7 - (queda / 0.7) ** 2 * (2.7 - nivel)
      const k = Math.max(0, (queda - 0.7) / 0.3)
      mancha.position.y = nivel - 0.08; mancha.scale.set(1 + k * 2, 0.35, 1 + k * 2)
      mancha.material.opacity = k > 0 && k < 1 ? 0.7 * (1 - k) : 0
      barra.rotation.y += 0.12
      r.render(cena, cam); raf = requestAnimationFrame(loop)
    }
    loop()
    const desce = e => { arrasto = e.clientX; el.setPointerCapture(e.pointerId) }
    const move = e => { if (arrasto !== null) { g.rotation.y = Math.max(-0.7, Math.min(0.7, g.rotation.y + (e.clientX - arrasto) * 0.006)); arrasto = e.clientX } }
    const sobe = () => { arrasto = null }
    el.addEventListener('pointerdown', desce); el.addEventListener('pointermove', move); el.addEventListener('pointerup', sobe)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointerdown', desce); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', sobe)
      g.traverse(o => { o.geometry?.dispose(); o.material?.dispose() }); r.dispose(); r.domElement.remove()
    }
  }, [])
  return <div ref={host} className="cena" role="img" aria-label="Bureta pingando base em um erlenmeyer" />
}

export default function Bancada() {
  const [ac, setAc] = useState('hcl')
  const [ind, setInd] = useState('fen')
  const [vb, setVb] = useState(0)
  const [aberta, setAberta] = useState(false)
  const ka = ACIDOS[ac][2], ph = calcPH(ka, 0.1, vb), cor = corDe(ind, ph)
  const somar = x => setVb(v => Math.min(60, Math.round((v + x) * 10) / 10))
  useEffect(() => { if (!aberta) return; const t = setInterval(() => somar(0.5), 160); return () => clearInterval(t) }, [aberta])
  useEffect(() => { if (vb >= 60) setAberta(false) }, [vb])
  const zerar = () => { setVb(0); setAberta(false) }
  const fase = vb === 0 ? ['Só ácido no frasco', 'Abra a torneira ou pingue a base para começar.']
    : vb < 24.5 ? ['Ainda sobra ácido', 'Cada gota de NaOH consome um pouco do H⁺ e forma água.']
    : vb <= 25.5 ? ['Ponto de equivalência', 'A quantidade de base igualou a de ácido. Repare como uma gota muda muito o pH.']
    : ['Agora sobra base', 'Não há mais ácido para consumir, então o OH⁻ se acumula.']
  const n = x => Math.max(0, x)
  const ions = [
    ac === 'hcl' ? ['H⁺', n(2.5 - 0.1 * vb), '#f0506e'] : ['CH₃COOH', n(2.5 - 0.1 * vb), '#8d6ab0'],
    ac === 'hcl' ? ['Cl⁻', 2.5, '#2f9e72'] : ['CH₃COO⁻', Math.min(2.5, 0.1 * vb), '#c77d28'],
    ['Na⁺', 0.1 * vb, '#8b5cf6'], ['OH⁻', n(0.1 * vb - 2.5), '#4f7bff'],
  ]
  const faixa = IND[ind][2]
  const serve = faixa && calcPH(ka, 0.1, 24.5) <= faixa[0] && calcPH(ka, 0.1, 25.5) >= faixa[1]
  const curva = Array.from({ length: Math.round(vb * 4) + 1 }, (_, i) => `${30 + i * 1.5},${150 - calcPH(ka, 0.1, i / 4) * 10}`).join(' ')
  return (
    <div className="bancada">
      <div className="palco">
        <Cena vb={vb} cor={cor} aberta={aberta} />
        <div className="visor"><strong>{f(ph)}</strong><span>pH<br />{f(vb)} mL de base</span><i style={{ background: cor }} /></div>
      </div>
      <div className="painel">
        <h3>1. Escolha o ácido</h3>
        <div className="opcoes">{Object.entries(ACIDOS).map(([k, [nome, desc]]) => <button key={k} aria-pressed={k === ac} onClick={() => { setAc(k); zerar() }}><b>{nome}</b><small>{desc}</small></button>)}</div>
        <h3>2. Escolha o indicador</h3>
        <div className="opcoes">{Object.entries(IND).map(([k, [nome, cores]]) => <button key={k} aria-pressed={k === ind} onClick={() => setInd(k)}><b>{nome}</b><em>{cores.map(([, c]) => <i key={c} style={{ background: c }} />)}</em></button>)}</div>
        <h3>3. Adicione a base (NaOH)</h3>
        <div className="acoes">
          <button onClick={() => somar(0.1)}>1 gota</button><button onClick={() => somar(1)}>+1 mL</button><button onClick={() => somar(5)}>+5 mL</button>
          <button className="forte" onClick={() => setAberta(!aberta)}>{aberta ? 'Fechar torneira' : 'Abrir torneira'}</button>
          <button onClick={zerar}>Recomeçar</button>
        </div>
      </div>
      <div className="explica" aria-live="polite">
        <h3>{fase[0]}</h3><p>{fase[1]}</p>
        {faixa && <p>{serve ? 'O indicador escolhido é adequado: vira junto com a equivalência.' : 'Atenção: este indicador vira longe da equivalência e daria um resultado errado.'}</p>}
      </div>
      <div className="lupa">
        <h3>Dentro do frasco</h3>
        {ions.map(([nome, q, c]) => <div key={nome}><b>{nome}</b><span><i style={{ width: `${q / 6 * 100}%`, background: c }} /></span><small>{f(q)} mmol</small></div>)}
      </div>
      <div className="grafico">
        <h3>Curva de titulação, desenhada enquanto você pinga</h3>
        <svg viewBox="0 0 400 180">
          {[0, 7, 14].map(p => <g key={p}><line x1="30" x2="390" y1={150 - p * 10} y2={150 - p * 10} /><text x="8" y={154 - p * 10}>{p}</text></g>)}
          <polyline points={curva} /><circle cx={30 + vb * 6} cy={150 - ph * 10} r="5" style={{ fill: cor }} />
          <text x="30" y="172">0 mL</text><text x="171" y="172">25 mL</text><text x="352" y="172">60 mL</text>
        </svg>
      </div>
    </div>
  )
}
