const LINE = '#c4b5fd'
const S = { stroke: LINE, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }
const T = ({ fontSize = 14, fill = '#ddd6fe', ...p }) => <text fontFamily="Manrope, system-ui, sans-serif" fontWeight="700" fontSize={fontSize} textAnchor="middle" fill={fill} {...p} />

const FRAME = {
  viewBox: '0 0 600 240',
  role: 'img',
  style: { width: '100%', display: 'block', background: 'linear-gradient(180deg,#181033,#120b26)', border: '1px solid rgba(167,139,250,.22)', borderRadius: 18 },
}

const Drop = ({ x, dur, y0 = 118, y1 = 200 }) => (
  <g>
    <path d="M0 -9 C6 0 8 4 8 7 a8 8 0 0 1 -16 0 C-8 4 -6 0 0 -9z" fill="#a78bfa" />
    <animateTransform attributeName="transform" type="translate" values={`${x} ${y0};${x} ${y1}`} dur={`${dur}s`} repeatCount="indefinite" />
  </g>
)

export default function Ilu({ id }) {
  if (id === 'acbase') {
    const marks = [['limão', 2, 70], ['refrigerante', 3, 48], ['café', 5, 70], ['água', 7, 70], ['sabão', 10, 70], ['alvejante', 12.5, 48]]
    return (
      <svg {...FRAME} aria-label="Escala de pH com exemplos do cotidiano">
        <defs>
          <linearGradient id="ph-g">
            <stop offset="0" stopColor="#f43f5e" /><stop offset=".25" stopColor="#fb923c" /><stop offset=".45" stopColor="#facc15" />
            <stop offset=".6" stopColor="#4ade80" /><stop offset=".8" stopColor="#38bdf8" /><stop offset="1" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        <rect x="30" y="110" width="540" height="36" rx="18" fill="url(#ph-g)" />
        {[0, 7, 14].map(n => <T key={n} x={30 + n * 540 / 14 + (n === 0 ? 12 : n === 14 ? -12 : 0)} y="170" fontSize="16">{n}</T>)}
        {marks.map(([l, p, y]) => {
          const x = 30 + p * 540 / 14
          return <g key={l}><line x1={x} y1={y + 6} x2={x} y2="108" stroke={LINE} strokeWidth="1.5" strokeDasharray="2 4" /><T x={x} y={y}>{l}</T></g>
        })}
        <T x="120" y="212">← ÁCIDO (mais H⁺)</T><T x="300" y="212">NEUTRO</T><T x="480" y="212">BÁSICO (mais OH⁻) →</T>
      </svg>
    )
  }
  if (id === 'eletro') return (
    <svg {...FRAME} aria-label="Esquema de uma pilha de zinco e cobre">
      <rect x="90" y="90" width="150" height="110" rx="10" fill="rgba(167,139,250,.12)" {...S} />
      <rect x="360" y="90" width="150" height="110" rx="10" fill="rgba(129,140,248,.2)" {...S} />
      <rect x="150" y="60" width="26" height="110" fill="#8b86b8" {...S} /><rect x="420" y="60" width="26" height="110" fill="#c084fc" {...S} />
      <path d="M163 60 V25 H433 V60" fill="none" {...S} /><circle cx="298" cy="25" r="16" fill="#7c3aed" {...S} />
      <path d="M240 120 Q300 70 360 120" fill="none" {...S} strokeDasharray="8 6" />
      <T x="163" y="226">Zn (ânodo −) oxida</T><T x="433" y="226">Cu (cátodo +) reduz</T><T x="298" y="72">ponte salina</T><T x="298" y="30" fill="#fff" fontSize="12">e⁻</T>
    </svg>
  )
  if (id === 'termo') return (
    <svg {...FRAME} aria-label="Diagrama de energia de uma reação exotérmica">
      <path d="M70 30 V210 H560" fill="none" {...S} />
      <line x1="110" y1="70" x2="250" y2="70" {...S} stroke="#f0abfc" /><line x1="380" y1="160" x2="520" y2="160" {...S} stroke="#818cf8" />
      <path d="M250 70 Q315 70 315 115 T380 160" fill="none" {...S} />
      <path d="M470 70 V150" fill="none" {...S} /><path d="M470 150 l-8 -14 m8 14 l8 -14" fill="none" {...S} />
      <T x="180" y="55">Reagentes</T><T x="450" y="185">Produtos</T><T x="560" y="110" textAnchor="end">ΔH &lt; 0</T><T x="40" y="125" fontSize="20">H</T><T x="300" y="232">Exotérmica: libera calor</T>
    </svg>
  )
  if (id === 'cin') return (
    <svg {...FRAME} aria-label="Energia de ativação com e sem catalisador">
      <path d="M60 170 H160 Q250 170 300 40 Q350 170 440 170 H550" fill="none" {...S} />
      <path d="M160 170 Q250 170 300 100 Q350 170 440 170" fill="none" {...S} stroke="#a78bfa" strokeDasharray="8 6" />
      <T x="300" y="28">Energia de ativação (sem catalisador)</T><T x="300" y="128" fill="#a78bfa">com catalisador</T><T x="110" y="200">Reagentes</T><T x="490" y="200">Produtos</T>
    </svg>
  )
  if (id === 'amb') return (
    <svg {...FRAME} aria-label="Chuva ácida originada por emissões industriais">
      <path d="M50 190 V120 L82 140 V120 L114 140 V92 H136 V190 Z" fill="#2a1f52" {...S} />
      <circle cx="125" cy="76" r="8" fill="#3b2f66" opacity=".9"><animate attributeName="cy" values="82;48" dur="3s" repeatCount="indefinite" /><animate attributeName="opacity" values=".9;0" dur="3s" repeatCount="indefinite" /></circle>
      <g fill="#3b2f66"><circle cx="250" cy="82" r="26" /><circle cx="292" cy="66" r="32" /><circle cx="336" cy="84" r="24" /><rect x="228" y="84" width="130" height="26" rx="13" /></g>
      {[0, 1, 2, 3, 4].map(k => <Drop key={k} x={252 + k * 28} dur={1.2 + k * .2} />)}
      <T x="92" y="214">SO₂, NOₓ</T><T x="300" y="232">H₂SO₄ + HNO₃ na chuva · pH &lt; 5,6</T>
      <g {...S} fill="#2a1f52"><rect x="458" y="150" width="8" height="40" /><circle cx="462" cy="136" r="24" fill="#4c3b8a" /></g>
      <g {...S} fill="#4c3b8a"><ellipse cx="540" cy="180" rx="24" ry="12" /><path d="M562 180 l16 -12 v24 z" /></g>
    </svg>
  )
  if (id === 'org') return (
    <svg {...FRAME} aria-label="Grupos funcionais: álcool e ácido carboxílico">
      <path d="M120 160 L170 130 L220 160 L270 130" fill="none" {...S} /><path d="M270 130 V80" fill="none" {...S} /><circle cx="270" cy="62" r="20" fill="#7c3aed" {...S} />
      <T x="270" y="68" fill="#fff" fontSize="15">OH</T><T x="190" y="200">Etanol: C₂H₅OH</T>
      <path d="M380 160 L430 130 L480 160" fill="none" {...S} /><path d="M480 160 V100" fill="none" {...S} /><circle cx="480" cy="82" r="20" fill="#a855f7" {...S} /><T x="480" y="88" fill="#fff" fontSize="15">O</T><T x="430" y="200">Ácido: –COOH</T>
    </svg>
  )
  if (id === 'este') return (
    <svg {...FRAME} aria-label="Balança representando a proporção em mols">
      <path d="M130 100 L470 100 M300 100 V190 M240 190 H360" fill="none" {...S} />
      <path d="M130 100 L100 150 H160 Z M470 100 L440 150 H500 Z" fill="rgba(167,139,250,.14)" {...S} />
      <circle cx="115" cy="136" r="9" fill="#8b5cf6" /><circle cx="145" cy="136" r="9" fill="#8b5cf6" />
      <circle cx="470" cy="134" r="12" fill="#e9d5ff" />
      <T x="130" y="178">reagentes</T><T x="470" y="178">produtos</T>
      <T x="300" y="226">2 H₂ + O₂ → 2 H₂O  (proporção em MOLS)</T>
    </svg>
  )
  if (id === 'solu') return (
    <svg {...FRAME} aria-label="Mesma quantidade de soluto em volumes crescentes">
      {[['#7c3aed', 6, 'concentrado'], ['#a78bfa', 3, 'diluído 2×'], ['#ddd6fe', 1, 'diluído 10×']].map(([c, n, l], k) => {
        const x = 90 + k * 180
        return (
          <g key={l}>
            <path d={`M${x} 40 V170 Q${x} 195 ${x + 25} 195 H${x + 55} Q${x + 80} 195 ${x + 80} 170 V40`} fill="none" {...S} />
            <rect x={x + 4} y="80" width="72" height="90" fill={c} opacity=".85" />
            {Array.from({ length: n }, (_, i) => <circle key={i} cx={x + 20 + (i % 3) * 20} cy={110 + Math.floor(i / 3) * 24} r="5" fill="#fff" opacity=".9" />)}
            <T x={x + 40} y="222">{l}</T>
          </g>
        )
      })}
    </svg>
  )
  return (
    <svg {...FRAME} aria-label="Modelo atômico com núcleo e elétrons">
      <circle cx="300" cy="120" r="25" fill="#7c3aed" {...S} /><T x="300" y="126" fill="#fff" fontSize="13">p⁺ n</T>
      {[70, 105].map(r => <ellipse key={r} cx="300" cy="120" rx={r * 1.6} ry={r} fill="none" {...S} strokeDasharray="4 8" />)}
      <circle cx="200" cy="85" r="9" fill="#e9d5ff"><animateMotion dur="6s" repeatCount="indefinite" path="M0 0 a112 70 0 1 1 0.1 0" /></circle>
      <T x="300" y="230">Núcleo (Z prótons + n nêutrons) e elétrons em camadas</T>
    </svg>
  )
}
