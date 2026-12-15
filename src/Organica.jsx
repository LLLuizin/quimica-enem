import { useState } from 'react'
import * as THREE from 'three'
import './estequio.css'
import './bancada.css'
import './aulaviz.css'
import Molecula from './Molecula.jsx'
import FuncoesOrg from './FuncoesOrg.jsx'

const PRE = ['met', 'et', 'prop', 'but', 'pent', 'hex', 'hept', 'oct']
/* nome, carbonos mínimos, ebulição (°C) a partir do mínimo, nomenclatura, força principal */
const FUN = {
  alcano: ['Alcano', 1, [-162, -89, -42, -1, 36, 69, 98, 126], n => PRE[n - 1] + 'ano', 'Dispersão de London (fraca)'],
  alceno: ['Alceno', 2, [-104, -48, -6, 30, 63, 94, 121], n => n > 3 ? PRE[n - 1] + '-1-eno' : PRE[n - 1] + 'eno', 'Dispersão de London (fraca)'],
  alcino: ['Alcino', 2, [-84, -23, 8, 40, 71, 100, 126], n => n > 3 ? PRE[n - 1] + '-1-ino' : PRE[n - 1] + 'ino', 'Dispersão de London (fraca)'],
  alcool: ['Álcool', 1, [65, 78, 97, 118, 138, 157, 176, 195], n => n > 2 ? PRE[n - 1] + 'an-1-ol' : PRE[n - 1] + 'anol', 'Ligação de hidrogênio'],
  aldeido: ['Aldeído', 1, [-19, 20, 49, 75, 103, 131, 153, 171], n => PRE[n - 1] + 'anal', 'Dipolo-dipolo'],
  cetona: ['Cetona', 3, [56, 80, 102, 128, 151, 173], n => PRE[n - 1] + (n > 4 ? 'an-2-ona' : 'anona'), 'Dipolo-dipolo'],
  acido: ['Ácido carboxílico', 1, [101, 118, 141, 164, 186, 205, 223, 239], n => 'ácido ' + PRE[n - 1] + 'anoico', 'Ligação de hidrogênio (dupla, entre pares)'],
  amina: ['Amina', 1, [-6, 17, 48, 78, 104, 132, 155, 180], n => n > 2 ? PRE[n - 1] + 'an-1-amina' : PRE[n - 1] + 'anamina', 'Ligação de hidrogênio'],
  areno: ['Aromático', 6, [80], () => 'benzeno', 'Dispersão de London'],
}
const ATOMO = { C: ['#4b4863', 0.62, 12], H: ['#b9b5d6', 0.4, 1], O: ['#f0506e', 0.58, 16], N: ['#4f7bff', 0.6, 14] }
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z).normalize()

/* Direções livres em volta de um átomo, segundo a geometria (VSEPR). */
function livres(viz, hib, k) {
  const soma = viz.reduce((s, v) => s.add(v), new THREE.Vector3()).negate().normalize()
  if (!viz.length) return hib === 2 ? [V(0, 1), V(-0.87, -0.5), V(0.87, -0.5)] : [V(1, 1, 1), V(-1, -1, 1), V(-1, 1, -1), V(1, -1, -1)]
  if (viz.length === 1) {
    if (hib === 1) return [soma]
    const lado = new THREE.Vector3(-soma.y, soma.x, 0).normalize()
    if (hib === 2) return [1, -1].map(s => soma.clone().multiplyScalar(0.5).addScaledVector(lado, s * 0.866))
    return [0, 2.09, 4.19].map(a => soma.clone().multiplyScalar(0.33).addScaledVector(lado, Math.cos(a) * 0.94).addScaledVector(new THREE.Vector3(0, 0, 1), Math.sin(a) * 0.94))
  }
  if (k === 1) return [soma]
  return [1, -1].map(s => soma.clone().multiplyScalar(0.58).add(new THREE.Vector3(0, 0, s * 0.82)))
}

function montar(fun, n) {
  const at = [], lig = []
  const novo = (el, pos) => at.push({ el, pos, viz: [] }) - 1
  const ligar = (a, b, ordem = 1) => { const d = at[b].pos.clone().sub(at[a].pos).normalize(); at[a].viz.push(d); at[b].viz.push(d.clone().negate()); lig.push([a, b, ordem]) }
  const preso = (a, el, dir, ordem = 1, dist = 1.2) => { const b = novo(el, at[a].pos.clone().addScaledVector(dir, dist)); ligar(a, b, ordem); return b }
  if (fun === 'areno') {
    for (let i = 0; i < 6; i++) novo('C', V(Math.cos(i * 1.047), Math.sin(i * 1.047)).multiplyScalar(1.4))
    for (let i = 0; i < 6; i++) ligar(i, (i + 1) % 6, i % 2 ? 1 : 2)
    for (let i = 0; i < 6; i++) preso(i, 'H', at[i].pos.clone().normalize(), 1, 1.05)
    return { at, lig }
  }
  let p = new THREE.Vector3(), ang = 0.52
  for (let i = 0; i < n; i++) {
    novo('C', p.clone())
    if (i && !(fun === 'alcino' && i === 1)) ang = -ang
    p.add(V(Math.cos(ang), Math.sin(ang)).multiplyScalar(1.4))
  }
  const centro = at.reduce((s, a) => s.add(a.pos), new THREE.Vector3()).divideScalar(n)
  at.forEach(a => a.pos.sub(centro))
  for (let i = 0; i < n - 1; i++) ligar(i, i + 1, i ? 1 : fun === 'alceno' ? 2 : fun === 'alcino' ? 3 : 1)
  const hib = i => (fun === 'alcino' && i < 2) ? 1 : (fun === 'alceno' && i < 2) || (fun === 'aldeido' && !i) || (fun === 'acido' && !i) || (fun === 'cetona' && i === 1) ? 2 : 3
  const alvo = fun === 'cetona' ? 1 : 0
  if (['alcool', 'amina', 'aldeido', 'acido', 'cetona'].includes(fun)) {
    const d = livres(at[alvo].viz, hib(alvo), fun === 'cetona' ? 1 : 2)
    if (fun === 'aldeido' || fun === 'cetona' || fun === 'acido') preso(alvo, 'O', d[0], 2)
    if (fun === 'alcool' || fun === 'acido') { const o = preso(alvo, 'O', d[fun === 'acido' ? 1 : 0]); preso(o, 'H', livres(at[o].viz, 3, 3)[0], 1, 0.95) }
    if (fun === 'amina') { const a = preso(alvo, 'N', d[0]); livres(at[a].viz, 3, 3).slice(0, 2).forEach(v => preso(a, 'H', v, 1, 0.95)) }
  }
  for (let i = 0; i < n; i++) {
    const usado = lig.reduce((s, [a, b, o]) => s + (a === i || b === i ? o : 0), 0), k = 4 - usado
    if (k > 0) livres(at[i].viz, hib(i), k).slice(0, k).forEach(v => preso(i, 'H', v, 1, 1.05))
  }
  return { at, lig }
}

const ROTEIRO = [
  ['Álcool da bebida', 'alcool', 2, 'Etanol. O grupo OH faz ligação de hidrogênio, por isso ele se mistura com água e ferve a 78 °C.'],
  ['Virou vinagre', 'acido', 2, 'Oxidando o etanol passa-se por etanal e chega-se ao ácido etanoico. É o que acontece com vinho esquecido aberto.'],
  ['Gás de cozinha', 'alcano', 3, 'Propano tem massa parecida com a do etanol, mas ferve a −42 °C: só há forças fracas entre as moléculas.'],
  ['Removedor de esmalte', 'cetona', 3, 'Propanona (acetona): a carbonila fica no meio da cadeia. É isômera do propanal.'],
  ['Anel aromático', 'areno', 6, 'No benzeno os elétrons se espalham pelo anel todo (ressonância). É tóxico e cancerígeno.'],
]

function Bancada() {
  const [fun, setFun] = useState('alcool')
  const [n, setN] = useState(2)
  const [passo, setPasso] = useState(null)
  const [mol, setMol] = useState(() => montar('alcool', 2))
  const ir = (f2, n2, p = null) => { const q = Math.max(FUN[f2][1], f2 === 'areno' ? 6 : n2); setFun(f2); setN(q); setMol(montar(f2, q)); setPasso(p) }
  const [titulo, min, pe, nome, forca] = FUN[fun]
  const cont = mol.at.reduce((s, a) => ({ ...s, [a.el]: (s[a.el] || 0) + 1 }), {})
  const formula = ['C', 'H', 'N', 'O'].filter(e => cont[e]).map(e => e + (cont[e] > 1 ? cont[e] : '')).join('')
  const massa = mol.at.reduce((s, a) => s + ATOMO[a.el][2], 0)
  const polar = ['alcool', 'aldeido', 'cetona', 'acido', 'amina'].includes(fun)
  return (
    <>
      <div className="roteiro">
        <p>Comece pelos exemplos do dia a dia e depois monte as suas.</p>
        {ROTEIRO.map((x, i) => <button key={x[0]} aria-pressed={passo === i} onClick={() => ir(x[1], x[2], i)}>{i + 1}. {x[0]}</button>)}
        {passo !== null && <p className="porque">{ROTEIRO[passo][3]}</p>}
      </div>
      <div className="bancada">
        <div className="palco">
          <Molecula mol={mol} fun={fun} />
          <div className="visor"><strong style={{ fontSize: '1.7rem' }}>{nome(n)}</strong><span>{formula}<br />{massa} g/mol</span></div>
        </div>
        <div className="painel">
          <h3>1. Função orgânica</h3>
          <div className="opcoes">{Object.entries(FUN).map(([k, v]) => <button key={k} aria-pressed={k === fun} onClick={() => ir(k, n)}><b>{v[0]}</b></button>)}</div>
          <h3>2. Carbonos na cadeia: {n}</h3>
          <input type="range" min={min} max={fun === 'areno' ? 6 : 8} value={n} disabled={fun === 'areno'} onChange={e => ir(fun, +e.target.value)} style={{ width: '100%', accentColor: '#8b5cf6' }} />
        </div>
        <div className="explica">
          <h3>{titulo}: o que esperar</h3>
          <p>Força entre moléculas: <b>{forca}</b></p>
          <p>Em água: <b>{polar && n <= 3 ? 'mistura bem' : polar && n <= 5 ? 'dissolve parcialmente' : 'praticamente não dissolve'}</b></p>
          <p>{polar && n > 3 ? 'A cadeia sem polaridade cresceu e vai vencendo a parte polar.' : polar ? 'A parte polar domina a molécula pequena.' : 'Molécula apolar: semelhante dissolve semelhante.'}</p>
        </div>
        <div className="lupa">
          <h3>Ponto de ebulição com {n} carbonos (°C)</h3>
          {Object.entries(FUN).filter(([k, v]) => k !== 'areno' && n >= v[1]).map(([k, v]) => <div key={k}><b>{v[0].split(' ')[0]}</b><span><i style={{ width: `${(v[2][n - v[1]] + 170) / 4.2}%`, background: k === fun ? '#e879f9' : '#6d28d9' }} /></span><small>{v[2][n - v[1]]}</small></div>)}
          {fun === 'areno' && <p>Benzeno: 80 °C.</p>}
        </div>
      </div>
    </>
  )
}

const LICOES = [
  { t: 'O carbono e suas cadeias', p: 'O carbono faz quatro ligações, como quem tem quatro mãos, e segura outros carbonos formando correntes. A cadeia pode ser aberta ou fechada, reta ou ramificada, saturada (só ligações simples) ou insaturada.', enem: 'Na fórmula em zigue-zague, cada ponta e cada dobra é um carbono, e os hidrogênios ficam subentendidos.' },
  { t: 'Como dar nome', p: 'O nome tem três peças: quantos carbonos, que tipo de ligação e qual função.', f: 'prefixo (met, et, prop, but) + an, en, in + o, ol, al, ona, oico', enem: 'Raramente pedem nomes difíceis. Pedem que você reconheça as funções em moléculas grandes, como remédios.' },
  { t: 'Isomeria', p: 'Isômeros têm a mesma fórmula molecular e arranjos diferentes, como as mesmas letras formando palavras diferentes.', conta: ['Cadeia: butano e metilpropano.', 'Posição: propan-1-ol e propan-2-ol.', 'Função: etanol e éter dimetílico.', 'Geométrica (cis e trans): exige ligação dupla ou anel.', 'Óptica: exige carbono com quatro ligantes diferentes.'], enem: 'Gordura trans e a diferença de efeito entre enantiômeros de remédios são temas frequentes.' },
  { t: 'Reações principais', p: 'Poucas reações resolvem a maior parte das questões.', conta: ['Combustão completa gera CO₂ e água; a incompleta gera CO ou fuligem.', 'Esterificação: ácido + álcool → éster + água.', 'Saponificação: gordura + base forte → sabão + glicerol.', 'Transesterificação: óleo + álcool → biodiesel + glicerol.', 'Fermentação: glicose → 2 etanol + 2 CO₂.', 'Hidrogenação: óleo vegetal + H₂ → gordura mais sólida.'], enem: 'O sabão limpa porque tem uma ponta que gosta de água e uma cauda que gosta de gordura.' },
  { t: 'Polímeros e petróleo', p: 'Polímero é uma corrente longa feita de peças repetidas. Na adição, as peças se somam (polietileno, PVC). Na condensação, saem moléculas pequenas como água (náilon, PET). O petróleo é separado por destilação fracionada, e o craqueamento quebra cadeias grandes em menores.', enem: 'Termoplásticos amolecem e podem ser reciclados; termofixos não.' },
]

export default function Organica() {
  return (
    <>
      <h2>Entenda a matéria</h2>
      <div className="licoes">{LICOES.map(l => (
        <article key={l.t}>
          <h3>{l.t}</h3><p>{l.p}</p>
          {l.f && <pre>{l.f}</pre>}
          {l.conta && <ol>{l.conta.map(x => <li key={x}>{x}</li>)}</ol>}
          <aside><b>Como cai no ENEM</b> {l.enem}</aside>
        </article>
      ))}</div>
      <FuncoesOrg />
      <h2 className="gap">Montador de moléculas</h2>
      <Bancada />
    </>
  )
}
