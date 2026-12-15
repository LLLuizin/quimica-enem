import TermoLab from './TermoLab.jsx'
import './estequio.css'
import './bancada.css'
import './aulaviz.css'

/* Diagrama de energia: alturas dos reagentes e dos produtos. */
const Grafico = ({ r, p, rotulo }) => (
  <figure style={{ width: 240 }}>
    <svg viewBox="0 0 200 130" style={{ width: 220 }}>
      <path d={`M10 ${r}H55C80 ${r} 80 12 100 12S120 ${p} 145 ${p}H190`} fill="none" stroke="#c084fc" strokeWidth="3" />
      <text x="10" y={r + 14} fill="#ece8fb" fontSize="10">reagentes</text><text x="145" y={p + 14} fill="#ece8fb" fontSize="10">produtos</text>
    </svg>
    <figcaption>{rotulo}</figcaption>
  </figure>
)

const LICOES = [
  { t: 'Calor que sai, calor que entra', p: 'Toda substância guarda energia, chamada entalpia (H). Numa reação, se os produtos guardam menos que os reagentes, a diferença sai como calor: é exotérmica. Se guardam mais, a reação puxa calor de fora: é endotérmica. Pense em dinheiro: sobrou troco, você devolve ao ambiente; faltou, você pede emprestado.', fig: true, f: 'ΔH = H(produtos) − H(reagentes)', enem: 'Combustão e respiração são exotérmicas. Fotossíntese, fusão e evaporação são endotérmicas. Suar refresca porque a água rouba calor da pele ao evaporar.' },
  { t: 'Calorimetria', p: 'Calor é energia em trânsito; temperatura mede a agitação das partículas. O calor específico diz quanto custa esquentar 1 g em 1 °C. O da água é alto, por isso o litoral tem temperaturas mais estáveis.', f: 'Q = m × c × ΔT', conta: ['Aquecer 500 g de água de 20 °C a 80 °C.', 'ΔT = 60 °C e c = 4,18 J/g°C.', 'Q = 500 × 4,18 × 60 = 125 400 J = 125,4 kJ.'], enem: 'Em alimentos, 1 cal = 4,18 J. A "caloria" do rótulo é a quilocaloria.' },
  { t: 'Energia de ligação', p: 'Quebrar uma ligação sempre gasta energia. Formar sempre libera. O saldo entre os dois decide o sinal do ΔH.', f: 'ΔH = ligações quebradas − ligações formadas', conta: ['H₂ + Cl₂ → 2 HCl', 'Quebra: H–H (436) + Cl–Cl (243) = 679 kJ.', 'Forma: 2 × H–Cl (431) = 862 kJ.', 'ΔH = 679 − 862 = −183 kJ.'], enem: 'Aqui a ordem é quebradas menos formadas. Na fórmula com entalpias é produtos menos reagentes.' },
  { t: 'Entalpia de formação', p: 'É o ΔH para formar 1 mol da substância a partir dos elementos na forma mais estável. Elementos nesse estado, como O₂ e carbono grafite, valem zero.', f: 'ΔH = soma dos produtos − soma dos reagentes', conta: ['CH₄ + 2 O₂ → CO₂ + 2 H₂O', 'Produtos: −394 + 2 × (−286) = −966 kJ.', 'Reagentes: −75 + 0 = −75 kJ.', 'ΔH = −966 − (−75) = −891 kJ.'], enem: 'Multiplique cada valor pelo coeficiente da equação.' },
  { t: 'Lei de Hess', p: 'O ΔH só depende do ponto de partida e de chegada, não do caminho. É como a altura entre dois andares: tanto faz ir de escada ou elevador.', f: 'ΔH total = soma dos ΔH das etapas', conta: ['Queremos C + ½ O₂ → CO.', 'C + O₂ → CO₂, ΔH = −393,5 kJ.', 'Invertendo CO + ½ O₂ → CO₂: CO₂ → CO + ½ O₂, ΔH = +283 kJ.', 'Somando: ΔH = −110,5 kJ.'], enem: 'Inverteu a equação, troque o sinal. Multiplicou a equação, multiplique o ΔH.' },
  { t: 'Escolhendo um combustível', p: 'Compare a energia por grama (importa no avião) ou por litro (importa no tanque), o CO₂ emitido e a origem, renovável ou fóssil.', enem: 'O CO₂ do etanol foi retirado do ar pela cana, o que compensa parte da emissão. A compensação não é total por causa do plantio e do transporte.' },
]

export default function Termoquimica() {
  return (
    <>
      <h2>Entenda a matéria</h2>
      <div className="licoes">{LICOES.map(l => (
        <article key={l.t}>
          <h3>{l.t}</h3><p>{l.p}</p>
          {l.fig && <div className="copos"><Grafico r={45} p={100} rotulo="Exotérmica: desce, ΔH negativo" /><Grafico r={100} p={45} rotulo="Endotérmica: sobe, ΔH positivo" /></div>}
          {l.f && <pre>{l.f}</pre>}
          {l.conta && <><h4>Conta resolvida</h4><ol>{l.conta.map(x => <li key={x}>{x}</li>)}</ol></>}
          <aside><b>Como cai no ENEM</b> {l.enem}</aside>
        </article>
      ))}</div>
      <h2 className="gap">Oficina de ligações: monte o ΔH</h2>
      <TermoLab />
    </>
  )
}
