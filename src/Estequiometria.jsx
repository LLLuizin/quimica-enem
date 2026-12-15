import { useEffect, useRef, useState } from 'react'
import './estequio.css'

const f = n => n.toLocaleString('pt-BR', { maximumFractionDigits: 2 })
const EL = { H: ['#eeeaff', 9], C: ['#4b4863', 14], N: ['#5b7cff', 14], O: ['#f0506e', 13] }
const d = 17
const MOL = {
  H2: { n: 'H₂', M: 2, at: [['H', -9, 0, 0], ['H', 9, 0, 0]] },
  O2: { n: 'O₂', M: 32, at: [['O', -11, 0, 0], ['O', 11, 0, 0]] },
  N2: { n: 'N₂', M: 28, at: [['N', -11, 0, 0], ['N', 11, 0, 0]] },
  CO: { n: 'CO', M: 28, at: [['C', -11, 0, 0], ['O', 12, 0, 0]] },
  CO2: { n: 'CO₂', M: 44, at: [['C', 0, 0, 0], ['O', -23, 0, 0], ['O', 23, 0, 0]] },
  H2O: { n: 'H₂O', M: 18, g: false, at: [['O', 0, -5, 0], ['H', -d, 9, 0], ['H', d, 9, 0]] },
  NH3: { n: 'NH₃', M: 17, at: [['N', 0, -6, 0], ['H', d, 7, 0], ['H', -9, 7, 15], ['H', -9, 7, -15]] },
  CH4: { n: 'CH₄', M: 16, at: [['C', 0, 0, 0], ['H', 13, 13, 13], ['H', -13, -13, 13], ['H', -13, 13, -13], ['H', 13, -13, -13]] },
}
const RX = [
  { nome: 'Célula a hidrogênio', r: [['H2', 2], ['O2', 1]], p: [['H2O', 2]] },
  { nome: 'Amônia (Haber-Bosch)', r: [['N2', 1], ['H2', 3]], p: [['NH3', 2]] },
  { nome: 'Queima do gás natural', r: [['CH4', 1], ['O2', 2]], p: [['CO2', 1], ['H2O', 2]] },
  { nome: 'Catalisador do carro', r: [['CO', 2], ['O2', 1]], p: [['CO2', 2]] },
]

/* Espalha as moléculas numa esfera e devolve a lista de átomos. */
function montar(lista) {
  const mols = lista.flatMap(([k, q]) => Array(q).fill(k))
  return mols.flatMap((k, i) => {
    const y = mols.length === 1 ? 0 : 1 - (2 * (i + 0.5)) / mols.length
    const raio = Math.sqrt(1 - y * y), a = i * 2.39996
    return MOL[k].at.map(([el, x, yy, z]) => ({ el, mol: i, x: x * 1.35 + Math.cos(a) * raio * 135, y: yy * 1.35 + y * 135, z: z * 1.35 + Math.sin(a) * raio * 135 }))
  })
}

function Cena({ antes, depois, reagiu }) {
  const cv = useRef(null)
  const rot = useRef({ y: 0.4, x: -0.3, drag: null, t: 0 })
  useEffect(() => {
    const c = cv.current, g = c.getContext('2d'), s = rot.current
    const parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const A = montar(antes), usados = new Set()
    const B = montar(depois)
    const pares = A.map(a => { const j = B.findIndex((b, i) => b.el === a.el && !usados.has(i)); usados.add(j); return [a, B[j]] })
    let raf
    const loop = () => {
      const alvo = reagiu ? 1 : 0
      s.t = parado ? alvo : s.t + Math.sign(alvo - s.t) * Math.min(0.012, Math.abs(alvo - s.t))
      if (!s.drag && !parado) s.y += 0.003
      const w = c.clientWidth, h = c.clientHeight, k = devicePixelRatio || 1
      if (c.width !== w * k) { c.width = w * k; c.height = h * k }
      g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h)
      const e = s.t * s.t * (3 - 2 * s.t), agito = Math.sin(Math.PI * s.t) * 0.55, esc = Math.min(w, h) / 360
      const pts = pares.map(([a, b]) => {
        const src = e < 0.5 ? a : b
        let x = (a.x + (b.x - a.x) * e) * (1 - agito), y = (a.y + (b.y - a.y) * e) * (1 - agito), z = (a.z + (b.z - a.z) * e) * (1 - agito)
        const cy = Math.cos(s.y), sy = Math.sin(s.y), cx = Math.cos(s.x), sx = Math.sin(s.x)
        ;[x, z] = [x * cy - z * sy, x * sy + z * cy]
        ;[y, z] = [y * cx - z * sx, y * sx + z * cx]
        const p = 600 / (600 + z)
        return { el: a.el, mol: (e < 0.5 ? 'a' : 'b') + src.mol, z, p, X: w / 2 + x * p * esc, Y: h / 2 + y * p * esc }
      })
      if (s.t < 0.05 || s.t > 0.95) {
        g.strokeStyle = 'rgba(196,181,253,.55)'; g.lineWidth = 4 * esc
        pts.forEach((a, i) => { const b = pts.slice(0, i).find(q => q.mol === a.mol); if (b) { g.beginPath(); g.moveTo(a.X, a.Y); g.lineTo(b.X, b.Y); g.stroke() } })
      }
      pts.sort((a, b) => b.z - a.z).forEach(({ el, X, Y, p }) => {
        const [cor, r0] = EL[el], r = r0 * p * esc
        const gr = g.createRadialGradient(X - r / 3, Y - r / 3, r / 8, X, Y, r)
        gr.addColorStop(0, '#fff'); gr.addColorStop(0.3, cor); gr.addColorStop(1, '#0b0816')
        g.fillStyle = gr; g.beginPath(); g.arc(X, Y, r, 0, 7); g.fill()
        g.font = `800 ${r * 1.15}px Manrope, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'
        g.lineWidth = r * 0.22; g.strokeStyle = el === 'H' ? '#fff' : '#0b0816'; g.strokeText(el, X, Y)
        g.fillStyle = el === 'H' ? '#1c1436' : '#fff'; g.fillText(el, X, Y)
      })
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [antes, depois, reagiu])
  const move = e => { const s = rot.current; if (!s.drag) return; s.y -= (e.clientX - s.drag[0]) * 0.008; s.x += (e.clientY - s.drag[1]) * 0.008; s.drag = [e.clientX, e.clientY] }
  return <canvas ref={cv} aria-label="Moléculas em 3D. Arraste para girar."
    onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); rot.current.drag = [e.clientX, e.clientY] }}
    onPointerMove={move} onPointerUp={() => { rot.current.drag = null }} onPointerCancel={() => { rot.current.drag = null }} />
}

function Reator() {
  const [i, setI] = useState(0)
  const [q, setQ] = useState([2, 2])
  const [rend, setRend] = useState(100)
  const [vm, setVm] = useState(22.4)
  const [reagiu, setReagiu] = useState(false)
  const rx = RX[i]
  const n = rx.r.map(([, c], j) => q[j] * c)
  const ext = Math.min(...q)
  const sobra = rx.r.map(([k, c], j) => [k, n[j] - c * ext])
  const prod = rx.p.map(([k, c]) => [k, c * ext])
  const antes = rx.r.map(([k], j) => [k, n[j]])
  const depois = [...prod, ...sobra]
  const lim = q[0] === q[1] ? null : MOL[rx.r[q[0] < q[1] ? 0 : 1][0]].n
  const eq = lado => lado.map(([k, c]) => (c > 1 ? c + ' ' : '') + MOL[k].n).join(' + ')
  const trocar = x => { setI(x); setQ([2, 2]); setReagiu(false) }
  return (
    <div className="reator">
      <div className="abas">{RX.map((r, x) => <button key={r.nome} aria-pressed={x === i} onClick={() => trocar(x)}>{r.nome}</button>)}</div>
      <p className="eq">{eq(rx.r)} → {eq(rx.p)}</p>
      <Cena antes={antes} depois={depois} reagiu={reagiu} />
      <ul className="legenda" aria-label="Legenda dos átomos">
        {[['H', 'Hidrogênio'], ['C', 'Carbono'], ['N', 'Nitrogênio'], ['O', 'Oxigênio']]
          .filter(([s]) => rx.r.some(([k]) => MOL[k].at.some(a => a[0] === s)))
          .map(([s, nome]) => <li key={s}><span style={{ background: EL[s][0], color: s === 'H' ? '#1c1436' : '#fff' }}>{s}</span>{nome}</li>)}
      </ul>
      <button className="btn" onClick={() => setReagiu(!reagiu)}>{reagiu ? 'Voltar aos reagentes' : 'Reagir'}</button>
      <div className="controles">
        {rx.r.map(([k, c], j) => (
          <label key={k}>{MOL[k].n}: {n[j]} mol ({f(n[j] * MOL[k].M)} g)
            <input type="range" min={c} max={c * 4} step={c} value={n[j]} onChange={e => { setQ(q.map((v, x) => (x === j ? e.target.value / c : v))); setReagiu(false) }} />
          </label>
        ))}
        <label>Rendimento: {rend}%<input type="range" min="10" max="100" step="5" value={rend} onChange={e => setRend(+e.target.value)} /></label>
        <label>Condição dos gases
          <select value={vm} onChange={e => setVm(+e.target.value)}><option value="22.4">CNTP (22,4 L/mol)</option><option value="24.5">25 °C e 1 atm (24,5 L/mol)</option></select>
        </label>
      </div>
      <p>{lim ? <><b>{lim}</b> é o reagente limitante. Sobra {sobra.filter(s => s[1]).map(([k, v]) => `${v} mol de ${MOL[k].n}`)}.</> : <>Proporção exata: nada sobra.</>}</p>
      <table>
        <thead><tr><th>Produto</th><th>Teórico</th><th>Obtido</th></tr></thead>
        <tbody>{prod.map(([k, v]) => {
          const real = v * rend / 100
          return <tr key={k}><td>{MOL[k].n}</td><td>{v} mol</td><td>{f(real * MOL[k].M)} g{MOL[k].g === false ? '' : `, ${f(real * vm)} L`}</td></tr>
        })}</tbody>
      </table>
      <p className="nota">Cada molécula desenhada representa 1 mol. A animação mostra a conversão completa; o rendimento entra na tabela. Nenhum átomo some: é a lei de Lavoisier.</p>
    </div>
  )
}

const AULA = [
  ['O mol, a unidade que conta partículas', 'Átomos são pequenos demais para contar um a um, então contamos em pacotes. Um mol tem 6,02 × 10²³ partículas (constante de Avogadro), assim como uma dúzia tem 12. A massa molar é o peso de um pacote em gramas, e você a soma pela tabela periódica: H₂O = 2×1 + 16 = 18 g/mol.', 'Quantas moléculas há em 9 g de água? 9 ÷ 18 = 0,5 mol, ou seja, 3,01 × 10²³ moléculas.'],
  ['As leis das massas', 'Lavoisier: em sistema fechado, a massa dos reagentes é igual à dos produtos. Proust: a proporção em massa de uma reação é sempre a mesma. Se 4 g de H₂ reagem com 32 g de O₂, então 8 g de H₂ pedem 64 g de O₂.', 'Uma palha de aço que enferruja ganha massa porque incorpora oxigênio do ar.'],
  ['Balanceamento', 'O número de átomos de cada elemento deve ser igual dos dois lados. Mexa só nos coeficientes, nunca nos índices da fórmula. Comece por metais, depois ametais, e deixe H e O por último.', 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O'],
  ['O roteiro que resolve quase tudo', 'Escreva a equação balanceada. Converta o dado para mol. Faça a regra de três com os coeficientes. Converta o resultado para o que foi pedido: gramas (× massa molar), litros de gás (× volume molar) ou partículas (× Avogadro).', 'Queimar 44 g de propano (1 mol) gera 3 mol de CO₂, ou 132 g.'],
  ['Pureza', 'Minério e calcário vêm com impurezas, que não reagem. Calcule primeiro a massa útil e só depois converta para mol.', '500 g de calcário com 80% de CaCO₃ têm 400 g úteis (4 mol), que liberam 4 mol de CO₂.'],
  ['Rendimento', 'Perdas e reações paralelas fazem sair menos que o previsto. Rendimento = obtido ÷ teórico. Se a questão pede quanto reagente usar, o rendimento faz você precisar de mais, então divida.', 'Para obter 90 g com rendimento de 75%, planeje um teórico de 120 g.'],
  ['Reagente limitante e excesso', 'Quando a questão dá a quantidade de dois reagentes, divida os mols de cada um pelo seu coeficiente. O menor resultado é o limitante, e todos os cálculos partem dele.', 'Com 3 mol de H₂ e 3 mol de O₂: 3÷2 = 1,5 e 3÷1 = 3. O H₂ limita.'],
  ['Reações em etapas', 'Na siderurgia e na produção de ácido sulfúrico, o produto de uma etapa alimenta a próxima. Ajuste os coeficientes para o intermediário se cancelar e some as equações.', 'S → SO₂ → SO₃ → H₂SO₄: 1 mol de enxofre (32 g) rende até 98 g de ácido.'],
  ['Fórmula mínima e composição', 'A partir das porcentagens, suponha 100 g, converta cada elemento em mol e divida todos pelo menor. A fórmula molecular é um múltiplo inteiro da mínima.', '40% C, 6,7% H e 53,3% O dão CH₂O. Com massa molar 180, é C₆H₁₂O₆.'],
]

export default function Estequiometria() {
  return (
    <>
      <h2>Entenda a matéria</h2>
      <div className="aulas">
        {AULA.map(([t, txt, ex], i) => (
          <details key={t} open={i === 0}><summary>{t}</summary><p>{txt}</p><p className="ex">{ex}</p></details>
        ))}
      </div>
      <p className="tip">No ENEM, cuide das unidades (kg, toneladas, mL) e leia se o enunciado fala em pureza ou rendimento antes de fazer a conta.</p>
      <h2 className="gap">Reator molecular</h2>
      <p>Escolha a reação, mude as quantidades, clique em Reagir e arraste para girar.</p>
      <Reator />
    </>
  )
}
