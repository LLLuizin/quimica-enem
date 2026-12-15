const R = ({ x, y, w, h, c, r = 0, s = '#171130' }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={c} stroke={s} strokeWidth="2" />
const P = ({ d, c, s = '#171130', w = 2 }) => <path d={d} fill={c} stroke={s} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
const C = ({ x, y, r, c }) => <circle cx={x} cy={y} r={r} fill={c} stroke="#171130" strokeWidth="2" />

const Placa = ({ x, y, t }) => (
  <g>
    <rect x={x - t.length * 4 - 10} y={y - 13} width={t.length * 8 + 20} height="24" rx="6" fill="#171130ee" />
    <text x={x} y={y + 4} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">{t}</text>
  </g>
)
const Fumaca = ({ x, y, c }) => [0, 1, 2].map(i => <circle key={i} className="fumaca" style={{ animationDelay: `${-i}s` }} cx={x} cy={y} r="11" fill={c} />)
const Chamine = ({ x, y, h }) => <><P d={`M${x} ${y + h}l3 ${-h}h16l3 ${h}z`} c="#b9594c" /><R x={x + 3} y={y + 8} w={16} h={8} c="#f1ede6" /><R x={x + 4} y={y + 28} w={15} h={8} c="#f1ede6" /></>
const Janelas = ({ x, y, n, c = '#ffe08a' }) => Array.from({ length: n }, (_, i) => <R key={i} x={x + i * 26} y={y} w={16} h={18} c={c} r={2} />)

function Roda({ x }) { return <><C x={x} y={0} r={11} c="#241f38" /><C x={x} y={0} r={4} c="#c9c5dd" /></> }

function Energia({ v }) {
  if (v === 2) return (
    <g>
      {[70, 150].map((x, i) => (
        <g key={x}>
          <P d={`M${x - 5} 285L${x - 2} ${170 + i * 18}h4L${x + 5} 285z`} c="#eef0fa" />
          <g transform={`translate(${x} ${170 + i * 18})`}>
            <g>{[0, 120, 240].map(a => <path key={a} transform={`rotate(${a})`} d="M-3 0Q-9-30 0-55Q7-28 3 0z" fill="#fff" stroke="#171130" strokeWidth="1.5" />)}
              <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur={`${4 + i}s`} repeatCount="indefinite" /></g>
            <C x={0} y={0} r={6} c="#8b5cf6" />
          </g>
        </g>
      ))}
      {[180, 225].map(x => <g key={x}><P d={`M${x} 285l12-34h38l-12 34z`} c="#2456b8" /><path d={`M${x + 6} 268h38M${x + 25} 251l-12 34`} stroke="#9cc4ff" strokeWidth="2" /></g>)}
    </g>
  )
  return (
    <g>
      <P d="M40 290C62 240 62 220 52 180H112C102 220 102 240 124 290Z" c="#d5d3e4" />
      <Fumaca x={82} y={170} c="#f4f4fb" />
      <R x={125} y={232} w={110} h={58} c={v ? '#5f7fa8' : '#6b5a66'} />
      <Janelas x={137} y={248} n={4} />
      <Chamine x={200} y={160} h={72} />
      <Fumaca x={211} y={150} c={v ? '#cfd3e6' : '#3b3432'} />
      {v === 0 ? <P d="M232 290q22-40 50 0z" c="#2b2730" /> : <><C x={258} y={266} r={24} c="#e8e9f3" /><path d="M243 286v8M273 286v8" stroke="#171130" strokeWidth="4" /></>}
    </g>
  )
}

function Veiculo({ v }) {
  return (
    <g>
      <g>
        <animateTransform attributeName="transform" type="translate" from="-140 395" to="1040 395" dur="11s" repeatCount="indefinite" />
        {v === 0 && <><R x={0} y={-52} w={78} h={44} c="#c98a3c" r={3} /><P d="M80-40h26l14 20v12H80z" c="#d9534f" /><P d="M86-35h17l9 14H86z" c="#bfe3ff" /><Fumaca x={-6} y={-12} c="#3b3432" /></>}
        {v === 1 && <><P d="M0-8v-18l20-4l16-18h36l22 20l16 4v16z" c="#3fae6a" /><P d="M26-30l13-13h13v13zM58-43h12l15 13H58z" c="#bfe3ff" /><Fumaca x={-6} y={-12} c="#d8dae8" /></>}
        {v === 2 && <><R x={0} y={-56} w={124} h={48} c="#8b5cf6" r={9} /><Janelas x={10} y={-47} n={4} c="#bfe3ff" /><P d="M58-24l8-9v7h8l-8 10v-8z" c="#ffd35c" /></>}
        <Roda x={22} /><Roda x={v === 2 ? 100 : 94} />
      </g>
    </g>
  )
}

export default function Vale({ esc, clima, acida, rio, foco, setFoco }) {
  const ruim = clima + acida
  const ceu = ruim > 9 ? ['#4a2f3d', '#c07a48'] : ruim > 4 ? ['#48417a', '#a895bd'] : ['#2457b8', '#a9daf7']
  const agua = rio > 5 ? '#6d7a2c' : rio > 2 ? '#3f8a78' : '#2f86d6'
  const seco = acida > 5
  const ponto = (id, x, y) => (
    <g className="ponto" role="button" tabIndex="0" aria-label={'Investigar ' + id} onClick={() => setFoco(id)} onKeyDown={e => e.key === 'Enter' && setFoco(id)}>
      <circle cx={x} cy={y} r="17" className={foco === id ? 'ativo' : ''} /><text x={x} y={y + 6}>?</text>
    </g>
  )
  return (
    <div className="vale-rolagem">
      <svg className="vale" viewBox="0 0 1000 580">
        <defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop stopColor={ceu[0]} /><stop offset="1" stopColor={ceu[1]} /></linearGradient></defs>
        <rect width="1000" height="580" fill="url(#ceu)" />
        <circle cx="900" cy="70" r={52 + clima * 5} fill="#ffb04a" opacity=".25" /><C x={900} y={70} r={36} c="#ffd76a" />
        {[0, 1, 2].map(i => <g key={i} className="nuvem" style={{ animationDelay: `${-i * 9}s` }}><path d={`M${180 + i * 210} ${85 + i * 16}q8-30 40-22q18-34 56-10q34-8 36 32z`} fill={acida > 4 ? '#8d8370' : '#fff'} /></g>)}
        {acida > 3 && Array.from({ length: acida * 7 }, (_, i) => <line key={i} className="chuva" style={{ animationDelay: `${-(i % 9) / 8}s` }} x1={180 + (i * 73) % 640} y1={110 + (i * 29) % 80} x2={175 + (i * 73) % 640} y2={126 + (i * 29) % 80} />)}
        <path d="M0 270Q180 150 380 250T700 215T1000 225V580H0Z" fill="#3d6e62" />
        <path d="M0 290Q250 265 500 295T1000 285V580H0Z" fill={seco ? '#8a8248' : '#4f9e5c'} />

        <Energia v={esc.energia} />
        <Placa x={150} y={312} t={['Usina a carvão', 'Usina a gás', 'Vento e sol'][esc.energia]} />

        <R x={320} y={230} w={140} h={65} c="#7d6fae" /><P d="M320 230l35-26v26l35-26v26l35-26v26z" c="#5d5190" />
        <Chamine x={424} y={140} h={90} /><Fumaca x={435} y={130} c={esc.filtro ? '#f4f4fb' : '#6b5a3c'} />
        <Janelas x={332} y={245} n={4} /><R x={372} y={270} w={24} h={25} c="#3a2f63" />
        {esc.filtro === 1 && <><R x={462} y={215} w={30} h={80} c="#3ecf8e" r={12} /><path d="M462 235h30M462 255h30M462 275h30" stroke="#171130" strokeWidth="2" /></>}
        <Placa x={400} y={312} t={esc.filtro ? 'Fábrica com filtro' : 'Fábrica sem filtro'} />

        {esc.lixo === 0 ? <>
          <P d="M510 298q20-42 45-38q22-32 50 0q28 2 36 38z" c="#8b7560" />
          {[[535, 284, '#2b2b35'], [568, 268, '#3567e8'], [598, 285, '#2b2b35'], [560, 290, '#e8e6ef'], [618, 290, '#d9534f']].map(([x, y, c]) => <g key={x}><C x={x} y={y} r={11} c={c} /><path d={`M${x - 4} ${y - 14}l4 5l5-6`} stroke="#171130" strokeWidth="2" fill="none" /></g>)}
          <path d="M545 245q-8-10 0-20t0-20M590 240q-8-10 0-20t0-20" stroke="#c9d27a" strokeWidth="3" fill="none" />
        </> : <>
          <P d="M515 296a58 58 0 01116 0z" c="#d8dbe8" /><R x={638} y={245} w={9} h={51} c="#9d97bd" />
          <P d="M642 244q-13-14 0-32q14 18 0 32z" c="#ff9a2f" />
        </>}
        <Placa x={575} y={312} t={esc.lixo ? 'Aterro com biogás' : 'Lixão'} />

        <P d="M685 298v-52l34-26l34 26v52z" c="#c4473f" /><R x={708} y={265} w={22} h={33} c="#f1ede6" />
        {[0, 1, 2, 3].map(i => <g key={i}><path d={`M765 ${258 + i * 12}h105`} stroke="#6e4a2c" strokeWidth="6" />{[0, 1, 2, 3, 4, 5].map(j => <path key={j} d={`M${772 + j * 18} ${258 + i * 12}q-7-10 0-12q7 2 0 12`} fill={seco ? '#c2a23c' : '#8fe06a'} />)}</g>)}
        {esc.campo === 0 && <><R x={822} y={220} w={32} h={28} c="#f1ede6" r={3} /><text x="838" y="239" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b02a37">NPK</text><path d="M830 250v8M840 250v12M850 250v8" stroke="#fff" strokeWidth="3" strokeDasharray="3 3" /></>}
        <Placa x={780} y={312} t={esc.campo ? 'Lavoura equilibrada' : 'Excesso de adubo'} />

        {[885, 940].map((x, i) => <g key={x}><R x={x} y={248 - i * 10} w={44} h={50 + i * 10} c={i ? '#e7a14f' : '#f1e3c6'} /><P d={`M${x - 6} ${248 - i * 10}l28-24l28 24z`} c="#9c3d52" /><R x={x + 8} y={258 - i * 8} w={12} h={12} c="#bfe3ff" /><R x={x + 25} y={274} w={12} h={24} c="#6b4a35" /></g>)}

        <rect y="348" width="1000" height="52" fill="#3c3a4c" /><path d="M0 374h1000" stroke="#ffd35c" strokeWidth="3" strokeDasharray="28 20" />
        <Veiculo v={esc.transporte} />
        <Placa x={90} y={420} t={['Caminhão a diesel', 'Carro a etanol', 'Ônibus elétrico'][esc.transporte]} />

        {Array.from({ length: Math.max(2, 9 - acida) }, (_, i) => <g key={i} transform={`translate(${250 + i * 42} ${418 + (i % 2) * 8})`}><R x={-4} y={4} w={8} h={24} c="#6b4a35" />{seco ? <path d="M0 6L-14-18M0 0L13-22M0 8V-28" stroke="#6b4a35" strokeWidth="4" fill="none" /> : <><C x={-9} y={0} r={12} c="#23774c" /><C x={9} y={0} r={12} c="#23774c" /><C x={0} y={-13} r={14} c="#2f9a5f" /></>}</g>)}

        <path d="M0 462Q250 435 500 468T1000 455V580H0Z" fill={agua} stroke="#d7c48a" strokeWidth="9" />
        {rio > 2 && Array.from({ length: rio * 5 }, (_, i) => <ellipse key={i} cx={(i * 137) % 990} cy={488 + (i * 41) % 80} rx="17" ry="5" fill="#a6c43a" />)}
        {Array.from({ length: Math.max(0, 6 - rio) }, (_, i) => <g key={i} className="peixe" style={{ animationDelay: `${-i * 2}s` }}><g transform={`translate(${90 + i * 140} ${505 + (i % 2) * 35})`}><P d="M0 0q22-22 46 0q-24 22-46 0l-15-13v26z" c="#ff9f43" /><C x={33} y={-4} r={3} c="#fff" /></g></g>)}
        {rio > 5 && [250, 520, 800].map(x => <g key={x} transform={`translate(${x} 478) scale(1 -1)`}><P d="M0 0q22-22 46 0q-24 22-46 0l-15-13v26z" c="#b9b6c9" /><path d="M29-7l8 8M37-7l-8 8" stroke="#171130" strokeWidth="2" /></g>)}

        {esc.esgoto === 0 ? <><R x={925} y={425} w={75} h={22} c="#8d86ad" /><P d="M928 436q-30 10-24 55q14 10 24 0q-4-30 8-42z" c="#6e5332" /></>
          : [875, 940].map(x => <g key={x}><ellipse cx={x} cy="436" rx="30" ry="16" fill="#c9c5dd" stroke="#171130" strokeWidth="2" /><ellipse cx={x} cy="432" rx="23" ry="10" fill="#4aa8e0" /></g>)}
        <Placa x={885} y={405} t={esc.esgoto ? 'Tratamento de esgoto' : 'Esgoto no rio'} />
        <Placa x={70} y={560} t="Rio" />

        {ponto('estufa', 845, 70)}{ponto('chuva', 280, 130)}{ponto('smog', 700, 190)}{ponto('rio', 450, 525)}{ponto('ozonio', 500, 35)}
      </svg>
    </div>
  )
}
