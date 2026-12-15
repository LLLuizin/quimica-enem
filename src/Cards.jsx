import { TOPICS } from './data.js'
import { Reveal } from './ui.jsx'
import './cards.css'

const range = n => Array.from({ length: n }, (_, i) => i)
const LEAF = 'M0 0 C14 -18 42 -20 62 0 C42 18 14 18 0 0Z'
const Leaf = ({ x, y, r, s = 1, c }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g className="sway"><path d={LEAF} fill={c} /><path d="M2 0H52M18 0l10-8M30 0l10 8" stroke="#0d2b1c" strokeWidth="1" opacity=".45" fill="none" /></g>
  </g>
)
const Pine = ({ x, y, s, c }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} fill={c} d="M0-90L22-52H10L32-20H18L40 14H5V30H-5V14H-40L-18-20H-32L-10-52H-22Z" />
)
const Glass = ({ x, c, h }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="4" y={190 - h} width="66" height={h} fill={c} />
    <ellipse cx="37" cy={190 - h} rx="33" ry="5" fill="#fff" opacity=".35" />
    <path d="M0 52L4 190Q5 198 14 198H60Q69 198 70 190L74 52" fill="none" stroke="#fff" strokeWidth="2.5" />
    <path d="M12 66L15 176" stroke="#fff" strokeWidth="5" opacity=".4" strokeLinecap="round" />
  </g>
)

const ART = {
  este: (
    <>
      <rect width="400" height="230" fill="#efe4cb" />
      {range(9).map(i => <path key={i} d={`M0 ${24 + i * 24}H400`} stroke="#9db4c0" opacity=".45" />)}
      <path d="M44 0V230" stroke="#c8553d" opacity=".6" />
      <g stroke="#3b2f20" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M200 66V188M160 192H240" />
        <g className="tilt-beam">
          <path d="M92 70H308M108 70L78 132M108 70L138 132M292 70L262 132M292 70L322 132" />
          <path d="M70 132Q108 160 146 132ZM254 132Q292 160 330 132Z" fill="#b7863b" />
          <g stroke="none" fill="#c8553d"><circle cx="92" cy="122" r="9" /><circle cx="108" cy="122" r="9" /><circle cx="116" cy="108" r="9" /><circle cx="100" cy="108" r="9" /></g>
          <g stroke="none" fill="#2f6f8f"><circle cx="286" cy="118" r="14" /></g>
          <g stroke="none" fill="#c8553d"><circle cx="272" cy="128" r="8" /><circle cx="302" cy="126" r="8" /></g>
        </g>
        <circle cx="200" cy="70" r="7" fill="#b7863b" />
      </g>
      <text x="200" y="218" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="17" fill="#3b2f20">2 H₂ + O₂ → 2 H₂O</text>
    </>
  ),
  solu: (
    <>
      <rect width="400" height="230" fill="#f4a261" />
      <rect y="192" width="400" height="38" fill="#9c4a22" />
      <Glass x={52} c="#c2410c" h={100} /><Glass x={163} c="#ee7b22" h={112} /><Glass x={274} c="#ffd18a" h={124} />
      <g transform="translate(350 40)"><circle r="34" fill="#e8590c" /><circle r="28" fill="#ffe8c2" />{range(8).map(i => <path key={i} transform={`rotate(${i * 45})`} d="M0-3L-9-24Q0-28 9-24Z" fill="#fb923c" />)}</g>
    </>
  ),
  acbase: (
    <>
      <rect width="400" height="230" fill="#e9e6ee" />
      <path d="M-10 230C-14 140 40 108 96 140C120 160 118 200 108 230Z" fill="#5b2a6e" />
      <path d="M8 230C14 182 40 160 84 150M40 188L30 152M52 176L92 180" stroke="#e3c8ea" strokeWidth="3" fill="none" strokeLinecap="round" />
      {['#d6336c', '#a855a8', '#5b5bb5', '#2b8a78', '#c9b52c'].map((c, i) => (
        <g key={c} transform={`translate(${126 + i * 50} 0)`}>
          <path d={`M4 ${104 - i * 3}H30V172A13 13 0 0 1 4 172Z`} fill={c} />
          <path d="M4 40V172A13 13 0 0 0 30 172V40M0 40H34" fill="none" stroke="#3d3550" strokeWidth="2.5" strokeLinecap="round" />
          <circle className="bubble" style={{ animationDelay: `${i * .25}s` }} cx="17" cy="165" r="3" fill="#fff" />
        </g>
      ))}
      <rect x="116" y="126" width="264" height="12" rx="3" fill="#a8743f" />
      <rect x="116" y="194" width="264" height="14" rx="3" fill="#8a5a2b" />
    </>
  ),
  termo: (
    <>
      <rect width="400" height="230" fill="#171a1f" />
      <path d="M96 40H304V112Q304 134 282 134H118Q96 134 96 112Z" fill="#8d99a6" />
      <path d="M304 58H378" stroke="#2b2f36" strokeWidth="16" strokeLinecap="round" />
      <rect x="90" y="34" width="220" height="12" rx="6" fill="#c3ccd5" />
      <path d="M116 56V108" stroke="#fff" strokeWidth="7" opacity=".3" strokeLinecap="round" />
      {range(9).map(i => (
        <g key={i} transform={`translate(${128 + i * 18} 184)`}>
          <g className="flame" style={{ animationDelay: `${i * -.13}s` }}>
            <path d="M0 0C-12-8-7-22 0-44C7-22 12-8 0 0Z" fill="#2f7ee6" />
            <path d="M0 0C-6-5-4-13 0-24C4-13 6-5 0 0Z" fill="#a5e8ff" />
          </g>
        </g>
      ))}
      <rect x="112" y="184" width="176" height="14" rx="7" fill="#4a505a" />
      <path d="M60 154H118M282 154H340M76 154V214M324 154V214" stroke="#3a3f48" strokeWidth="9" strokeLinecap="round" />
    </>
  ),
  eletro: (
    <>
      <rect width="400" height="230" fill="#10283f" />
      {range(16).map(i => <path key={i} d={`M${i * 26} 0V230M0 ${i * 26}H400`} stroke="#6fa8d6" opacity=".12" />)}
      {[[52, '#9fb4c4'], [236, '#3b82c4']].map(([x, c]) => (
        <g key={x}>
          <rect x={x + 3} y="138" width="106" height="66" fill={c} opacity=".45" />
          <path d={`M${x} 108V196Q${x} 207 ${x + 11} 207H${x + 101}Q${x + 112} 207 ${x + 112} 196V108`} fill="none" stroke="#cfe3f3" strokeWidth="2.5" />
        </g>
      ))}
      <rect x="80" y="96" width="24" height="90" fill="#b9c2c9" /><rect x="296" y="96" width="24" height="90" fill="#c8773f" />
      <path d="M142 172V126Q142 112 156 112H244Q258 112 258 126V172" fill="none" stroke="#e9dcc0" strokeWidth="12" opacity=".8" />
      <path d="M92 96V50H180M220 50H308V96" fill="none" stroke="#e08a4b" strokeWidth="3.5" />
      <circle className="lamp-glow" cx="200" cy="44" r="34" fill="#ffd966" />
      <path d="M188 58C170 40 178 18 200 18S230 40 212 58Z" fill="#ffe89a" /><rect x="188" y="58" width="24" height="14" rx="3" fill="#8b939c" />
      <g fill="#cfe3f3" fontFamily="Georgia, serif" fontSize="16" textAnchor="middle"><text x="62" y="92">Zn</text><text x="340" y="92">Cu</text></g>
    </>
  ),
  org: (
    <>
      <rect width="400" height="230" fill="#2a2119" />
      {[30, 62, 348, 378].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 230L${x + (i < 2 ? 14 : -14)} ${30 + (i % 2) * 34}`} stroke="#8a9a3b" strokeWidth="12" />
          <path d={`M${x} 230L${x + (i < 2 ? 14 : -14)} ${30 + (i % 2) * 34}`} stroke="#2a2119" strokeWidth="14" strokeDasharray="3 34" />
        </g>
      ))}
      <Leaf x={44} y={36} r={-35} s={1.3} c="#6f8a2f" /><Leaf x={360} y={40} r={215} s={1.3} c="#6f8a2f" />
      <g stroke="#f1e3c6" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M120 134L164 108L208 134L252 108M248 108V66M258 108V66M252 108L290 130" />
      </g>
      <g fontFamily="Georgia, serif" fontSize="22" fill="#f1e3c6" textAnchor="middle"><text x="253" y="56" fill="#ff8a65">O</text><text x="308" y="148" fill="#ff8a65">OH</text><text x="200" y="196" fontStyle="italic" fontSize="17">ácido butanoico</text></g>
    </>
  ),
  cin: (
    <>
      <rect width="400" height="230" fill="#bfe3e6" />
      <rect y="190" width="400" height="40" fill="#2d6a73" />
      <path d="M138 62H262L250 204H150Z" fill="#6fc3d0" />
      <ellipse cx="200" cy="62" rx="62" ry="7" fill="#e6fbff" />
      <path d="M132 24L150 204H250L268 24" fill="none" stroke="#14454d" strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="204" cy="190" rx="30" ry="9" fill="#fff" />
      {range(18).map(i => <circle key={i} className="bubble" style={{ animationDelay: `${i * -.17}s` }} cx={170 + (i * 37) % 62} cy={180 - (i * 23) % 96} r={2 + i % 4} fill="none" stroke="#fff" strokeWidth="1.5" />)}
      <g stroke="#14454d" strokeWidth="3" fill="none" strokeLinejoin="round">
        <path d="M312 102H362M312 192H362M318 102C318 136 356 158 356 192M356 102C356 136 318 158 318 192" />
        <path d="M325 118H349L337 138ZM320 191Q337 160 354 191Z" fill="#e9a23b" stroke="none" />
      </g>
    </>
  ),
  amb: (
    <>
      <rect width="400" height="230" fill="#cfe5c8" />
      <circle cx="318" cy="50" r="24" fill="#f6d365" />
      <path d="M0 132Q90 82 190 126T400 108V230H0Z" fill="#8fbc8a" />
      {range(11).map(i => <Pine key={i} x={12 + i * 38} y={128 + (i % 3) * 9} s={.48 + (i % 2) * .12} c="#4f8a5b" />)}
      <path d="M0 168Q120 132 240 170T400 160V230H0Z" fill="#2f6b45" />
      <Pine x={66} y={162} s={1} c="#1f5236" /><Pine x={112} y={178} s={.7} c="#173f2b" /><Pine x={330} y={160} s={1.1} c="#1f5236" />
      <path d="M205 152C170 178 250 190 190 230H275C300 195 214 180 217 152Z" fill="#7cc4d4" />
      <Leaf x={-8} y={232} r={-62} s={1.5} c="#3f8f4f" /><Leaf x={6} y={236} r={-24} s={1.3} c="#62a844" /><Leaf x={24} y={240} r={-95} s={1.1} c="#2c7a48" />
      <Leaf x={408} y={232} r={242} s={1.5} c="#62a844" /><Leaf x={394} y={238} r={204} s={1.3} c="#3f8f4f" />
    </>
  ),
  geral: (
    <>
      <rect width="400" height="230" fill="#22336b" />
      {[[11, 'Na', 'Sódio', '22,99', '#f2b134'], [17, 'Cl', 'Cloro', '35,45', '#7fd1ae'], [6, 'C', 'Carbono', '12,01', '#f4ecd8'], [26, 'Fe', 'Ferro', '55,85', '#ee8262']].map(([z, s, n, m, c], i) => (
        <g key={s} transform={`translate(${30 + i * 88} ${i % 2 ? 72 : 42}) rotate(${[-5, 3, -2, 5][i]})`}>
          <g className="hop" style={{ animationDelay: `${i * .1}s` }}>
            <rect width="76" height="104" rx="4" fill={c} />
            <g fill="#141c3d" fontFamily="Georgia, serif"><text x="8" y="18" fontSize="13">{z}</text><text x="38" y="62" fontSize="36" textAnchor="middle">{s}</text><text x="38" y="80" fontSize="12" textAnchor="middle">{n}</text><text x="38" y="96" fontSize="11" textAnchor="middle">{m}</text></g>
          </g>
        </g>
      ))}
    </>
  ),
}

/* [fundo do rodapé, texto, frase do cartão] */
const INFO = {
  este: ['#3b2f20', '#f6ecd6', 'Mols, proporções e reagente limitante, como numa receita.'],
  solu: ['#7c2d12', '#ffedd5', 'Concentração e diluição, do suco ao soro caseiro.'],
  acbase: ['#4a2259', '#f6e8fa', 'pH e indicadores, com repolho roxo na bancada.'],
  termo: ['#0f1115', '#d9ecff', 'O calor que entra e sai quando algo reage ou queima.'],
  eletro: ['#0a1b2c', '#d8ecfb', 'Pilhas, eletrólise e o caminho dos elétrons.'],
  org: ['#4a3822', '#f7ead0', 'Carbono, funções e cadeias, da cana ao combustível.'],
  cin: ['#14454d', '#ddf6f8', 'Por que umas reações correm e outras esperam.'],
  amb: ['#14422a', '#e4f5dc', 'Florestas, água, chuva ácida e efeito estufa.'],
  geral: ['#141c3d', '#eef0ff', 'Átomos, tabela periódica e ligações.'],
}

/* Tilt 3D: o cartão inclina na direção do mouse (ignora toque e "reduzir movimento"). */
const tilt = e => {
  if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = e.currentTarget
  const r = el.parentElement.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  el.style.setProperty('--rx', `${((0.5 - y) * 10).toFixed(2)}deg`)
  el.style.setProperty('--ry', `${((x - 0.5) * 12).toFixed(2)}deg`)
}
const untilt = e => {
  e.currentTarget.style.removeProperty('--rx')
  e.currentTarget.style.removeProperty('--ry')
}

export default function TopicCards({ go }) {
  return (
    <div className="materias">
      {TOPICS.map((t, i) => {
        const [bg, fg, txt] = INFO[t.id]
        return (
          <Reveal key={t.id} delay={(i % 3) * 100}>
            <button className="materia" style={{ '--bg': bg, '--fg': fg }} onClick={() => go(t.id)} onPointerMove={tilt} onPointerLeave={untilt}>
              <svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{ART[t.id]}</svg>
              <span className="materia-txt"><strong>{t.nome}</strong><span>{txt}</span></span>
            </button>
          </Reveal>
        )
      })}
    </div>
  )
}
