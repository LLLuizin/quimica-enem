import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import './funcoes.css'

const AT = { C: ['#565273', 0.46, 'Carbono'], H: ['#e9e7f5', 0.28, 'Hidrogênio'], O: ['#e5384f', 0.46, 'Oxigênio'], N: ['#3567e8', 0.47, 'Nitrogênio'] }
const GRUPO = { alcano: 'Só C e H, ligações simples', alceno: 'Ligação dupla C=C', alcino: 'Ligação tripla C≡C', alcool: 'Hidroxila (OH)', aldeido: 'Carbonila na ponta (CHO)', cetona: 'Carbonila no meio (C=O)', acido: 'Carboxila (COOH)', amina: 'Grupo amino (NH₂)', areno: 'Anel aromático' }

/* Índices dos átomos que formam o grupo funcional. */
function destaque({ at, lig }, fun) {
  const s = new Set()
  if (fun === 'areno') at.forEach((a, i) => a.el === 'C' && s.add(i))
  lig.forEach(([a, b, o]) => {
    if (o > 1 && fun !== 'areno') { s.add(a); s.add(b) }
    if ('ON'.includes(at[a].el) || 'ON'.includes(at[b].el)) {
      if (at[a].el !== 'C') s.add(a)
      if (at[b].el !== 'C') s.add(b)
    }
  })
  return s
}

export default function Molecula({ mol, fun }) {
  const host = useRef(null), props = useRef({})
  const [verH, setVerH] = useState(true)
  const [zerar, setZerar] = useState(0)
  props.current = { mol, fun, verH, zerar }
  useEffect(() => {
    const el = host.current
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    r.setPixelRatio(Math.min(devicePixelRatio, 2)); el.appendChild(r.domElement)
    const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 0.1, 200), g = new THREE.Group()
    cena.add(g, new THREE.HemisphereLight('#ffffff', '#3a2a6a', 2))
    const luz = new THREE.DirectionalLight('#ffffff', 1.8); luz.position.set(3, 5, 6); cena.add(luz)
    const bola = new THREE.SphereGeometry(1, 32, 24), tubo = new THREE.CylinderGeometry(0.09, 0.09, 1, 16)
    const cinza = new THREE.MeshStandardMaterial({ color: '#b7b0d4', roughness: 0.4 })
    const halo = new THREE.MeshBasicMaterial({ color: '#ffd35c', transparent: true, opacity: 0.28, depthWrite: false })
    const mats = {}, letras = {}
    Object.entries(AT).forEach(([k, [cor]]) => {
      mats[k] = new THREE.MeshStandardMaterial({ color: cor, roughness: 0.35 })
      const c = document.createElement('canvas'); c.width = c.height = 128
      const x = c.getContext('2d'); x.font = '800 92px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'
      x.fillStyle = k === 'H' ? '#1c1436' : '#fff'; x.fillText(k, 64, 70)
      letras[k] = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthWrite: false })
    })
    let chave = '', raio = 3, rotulos = [], arrasto = null, raf, z = 0
    const loop = () => {
      const p = props.current, w = el.clientWidth, h = el.clientHeight
      const nova = [p.mol.at.length, p.fun, p.verH].join()
      if (nova !== chave || p.mol !== g.userData.mol) {
        chave = nova; g.userData.mol = p.mol; g.clear(); rotulos = []
        const { at, lig } = p.mol, dest = destaque(p.mol, p.fun)
        const some = i => !p.verH && at[i].el === 'H' && !dest.has(i)
        at.forEach((a, i) => {
          if (some(i)) return
          const tam = AT[a.el][1]
          const m = new THREE.Mesh(bola, mats[a.el]); m.position.copy(a.pos); m.scale.setScalar(tam); g.add(m)
          if (dest.has(i)) { const a2 = new THREE.Mesh(bola, halo); a2.position.copy(a.pos); a2.scale.setScalar(tam * 1.45); g.add(a2) }
          const s = new THREE.Sprite(letras[a.el]); s.scale.setScalar(tam * 1.3); g.add(s)
          rotulos.push([s, a.pos, tam])
        })
        lig.forEach(([a, b, o]) => {
          if (some(a) || some(b)) return
          const d = at[b].pos.clone().sub(at[a].pos), lado = new THREE.Vector3(-d.y, d.x, 0).normalize()
          for (let k = 0; k < o; k++) {
            const c = new THREE.Mesh(tubo, cinza)
            c.position.copy(at[a].pos).addScaledVector(d, 0.5).addScaledVector(lado, (k - (o - 1) / 2) * 0.27)
            c.scale.y = d.length(); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); g.add(c)
          }
        })
        raio = Math.max(...at.map(a => a.pos.length())) + 0.7
      }
      if (z !== p.zerar) { z = p.zerar; g.rotation.set(0, 0, 0) }
      if (w !== r.domElement.clientWidth || h !== r.domElement.clientHeight) r.setSize(w, h)
      cam.aspect = w / h; cam.position.z = raio / 0.25 / Math.min(1.25, cam.aspect); cam.updateProjectionMatrix()
      // a letra fica sempre na face do átomo voltada para quem olha
      const inverso = g.quaternion.clone().invert()
      rotulos.forEach(([s, pos, tam]) => s.position.copy(pos).add(new THREE.Vector3(0, 0, tam * 1.05).applyQuaternion(inverso)))
      r.render(cena, cam); raf = requestAnimationFrame(loop)
    }
    loop()
    el.onpointerdown = e => { arrasto = [e.clientX, e.clientY]; el.setPointerCapture(e.pointerId) }
    el.onpointermove = e => { if (!arrasto) return; g.rotation.y += (e.clientX - arrasto[0]) * 0.008; g.rotation.x += (e.clientY - arrasto[1]) * 0.008; arrasto = [e.clientX, e.clientY] }
    el.onpointerup = el.onpointercancel = () => { arrasto = null }
    return () => { cancelAnimationFrame(raf); [bola, tubo, cinza, halo, ...Object.values(mats)].forEach(x => x.dispose()); Object.values(letras).forEach(m => { m.map.dispose(); m.dispose() }); r.dispose(); r.domElement.remove() }
  }, [])
  return (
    <>
      <div ref={host} className="cena" role="img" aria-label="Modelo 3D da molécula. Arraste para girar." />
      <div className="mol-barra">
        <p><i /> Em destaque: <b>{GRUPO[fun]}</b></p>
        <div className="mol-legenda">{Object.entries(AT).filter(([k]) => mol.at.some(a => a.el === k)).map(([k, [cor, , nome]]) => <span key={k}><i style={{ background: cor }} />{k} = {nome}</span>)}</div>
        <button onClick={() => setVerH(!verH)}>{verH ? 'Esconder hidrogênios' : 'Mostrar hidrogênios'}</button>
        <button onClick={() => setZerar(zerar + 1)}>Voltar à frente</button>
      </div>
    </>
  )
}
