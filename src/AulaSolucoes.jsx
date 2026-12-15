import './aulaviz.css'

/* Desenho de um copo: n partículas, altura do líquido h e cristais no fundo. */
function Copo({ n, h = 70, fundo = 0, rotulo }) {
  return (
    <figure>
      <svg viewBox="0 0 100 130">
        <rect x="14" y={112 - h} width="72" height={h} fill="#6f9dff" opacity=".22" />
        {Array.from({ length: n }, (_, i) => <circle key={i} cx={21 + ((i * 0.618) % 1) * 58} cy={116 - h + ((i * 0.377) % 1) * (h - 12)} r="3.6" fill="#c084fc" />)}
        {Array.from({ length: fundo }, (_, i) => <rect key={i} x={17 + (i % 9) * 7.4} y={104 - Math.floor(i / 9) * 7} width="6" height="6" fill="#f4f1ff" />)}
        <path d="M14 14V112H86V14" fill="none" stroke="#c4b5fd" strokeWidth="2.5" />
      </svg>
      <figcaption>{rotulo}</figcaption>
    </figure>
  )
}

const LICOES = [
  { t: 'O que é uma solução', p: 'Pense num café adoçado. O açúcar não sumiu: ele se separou em partículas tão pequenas que você não vê, espalhadas por igual. Quem se dissolve é o soluto (açúcar). Quem dissolve é o solvente (água). Os dois juntos são a solução.',
    copos: [{ n: 14, rotulo: 'Solução: tudo igual em qualquer ponto' }, { n: 0, fundo: 22, rotulo: 'Sem mexer e sem dissolver: duas fases' }],
    enem: 'Leite e neblina parecem uniformes, mas são coloides: espalham a luz (efeito Tyndall). Água barrenta é suspensão: decanta e pode ser filtrada.' },
  { t: 'Concentração: quão forte está', p: 'Dois copos do mesmo suco podem ter gostos diferentes. O que muda é quanto pó há em cada litro. Concentração é essa relação entre quantidade de soluto e quantidade de solução.',
    copos: [{ n: 8, rotulo: 'Suco fraco' }, { n: 34, rotulo: 'Suco forte: mesmo volume, mais soluto' }], f: 'C = massa (g) ÷ volume (L)      M = mols ÷ volume (L)',
    conta: ['Dissolvi 11,7 g de sal até completar 500 mL.', 'Concentração comum: 11,7 ÷ 0,5 = 23,4 g/L.', 'Mols de NaCl: 11,7 ÷ 58,5 = 0,2 mol.', 'Molaridade: 0,2 ÷ 0,5 = 0,4 mol/L.'],
    enem: 'Passe mL para L antes de dividir. Para ligar as duas medidas, use C = M × massa molar.' },
  { t: 'Porcentagem e ppm', p: 'Porcentagem diz quantas partes há em cada 100. Quando o soluto é pouquíssimo, como um poluente na água, usamos partes por milhão.',
    f: '% em massa = massa do soluto ÷ massa da solução × 100      1 ppm = 1 mg/L (em água)',
    conta: ['O limite de uma substância é 1,5 ppm.', 'Isso significa 1,5 mg em cada litro.', 'Numa caixa de 1000 L cabem no máximo 1500 mg, ou 1,5 g.'],
    enem: 'Álcool 70% em volume (°GL) e 70% em massa (INPM) não são a mesma coisa.' },
  { t: 'Diluir: mais água, mesmo soluto', p: 'Ao colocar água no suco, você não tira nem põe pó. As mesmas partículas passam a dividir um espaço maior.',
    copos: [{ n: 16, h: 40, rotulo: 'Antes' }, { n: 16, h: 90, rotulo: 'Depois: mesmas 16 partículas' }], f: 'C₁ × V₁ = C₂ × V₂',
    conta: ['Tenho 100 mL a 2 mol/L e completo até 400 mL.', '2 × 100 = C₂ × 400.', 'C₂ = 0,5 mol/L. O volume quadruplicou, a concentração caiu a um quarto.'],
    enem: '"Acrescentar 300 mL de água" é diferente de "completar até 300 mL".' },
  { t: 'Saturação: a água tem um limite', p: 'Imagine um ônibus com lugares contados. Enquanto há assento, o soluto entra. Lotou, quem chega fica de fora, no fundo do copo. Esse limite depende da temperatura.',
    copos: [{ n: 10, rotulo: 'Insaturada' }, { n: 30, rotulo: 'Saturada' }, { n: 30, fundo: 18, rotulo: 'Saturada com corpo de fundo' }],
    conta: ['A solubilidade do NaCl é 36 g em 100 g de água a 20 °C.', 'Em 200 g de água dissolvem até 72 g.', 'Se eu colocar 90 g, sobram 18 g no fundo.'],
    enem: 'Gases são o contrário dos sólidos: esquentou, dissolve menos. É por isso que peixes sofrem em água quente.' },
  { t: 'Eletricidade e partículas', p: 'Para a corrente passar pela água, precisa haver cargas andando. O sal se separa em íons positivos e negativos. O açúcar se espalha em moléculas inteiras, sem carga.',
    enem: 'Mais partículas dissolvidas baixam o ponto de congelamento e elevam o de ebulição. 1 mol de NaCl vale cerca de 2 mol de partículas.' },
]

export default function AulaSolucoes() {
  return (
    <div className="licoes">
      {LICOES.map(l => (
        <article key={l.t}>
          <h3>{l.t}</h3>
          <p>{l.p}</p>
          {l.copos && <div className="copos">{l.copos.map(c => <Copo key={c.rotulo} {...c} />)}</div>}
          {l.f && <pre>{l.f}</pre>}
          {l.conta && <><h4>Conta resolvida</h4><ol>{l.conta.map(x => <li key={x}>{x}</li>)}</ol></>}
          <aside><b>Como cai no ENEM</b> {l.enem}</aside>
        </article>
      ))}
    </div>
  )
}
