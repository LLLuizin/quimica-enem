import { useState } from 'react'
import './geral.css'

import { Tabela, Montador, Ligacao } from './Tabela.jsx'

const LICOES = [
  ['Modelos atômicos', 'Dalton: bola maciça. Thomson: pudim de passas, com elétrons dentro de uma massa positiva. Rutherford: núcleo pequeno e denso, descoberto pelo espalhamento de partículas alfa. Bohr: elétrons em camadas de energia fixa; ao saltar de camada, emitem luz de cor definida, o que explica os fogos de artifício e o teste da chama.'],
  ['Propriedades periódicas', 'Raio atômico, eletronegatividade e energia de ionização variam de forma previsível. Quanto mais elétrons em camadas, maior o átomo. Quanto mais próximo do flúor, maior a atração por elétrons. Raciocine pela posição, sem decorar valores.'],
  ['Geometria e polaridade', 'Os pares de elétrons se afastam o máximo possível. CO₂ é linear e apolar mesmo com ligações polares, porque elas se cancelam. H₂O é angular e polar. NH₃ é piramidal. CH₄ é tetraédrica e apolar.'],
  ['Forças entre moléculas', 'Dispersão de London (todas, fraca), dipolo-dipolo (moléculas polares) e ligação de hidrogênio (H ligado a F, O ou N, a mais forte). Quanto mais forte a força, maior o ponto de ebulição. Por isso a água, tão pequena, ferve a 100 °C.'],
  ['Misturas e separação', 'Decantação (sólido ou líquido imiscível), filtração (sólido em líquido), destilação simples (sólido dissolvido), fracionada (líquidos de pontos de ebulição diferentes), catação, peneiração, separação magnética, flotação e evaporação. Sempre escolha pela propriedade que difere.'],
]
const meia = [1, 2, 3, 4, 5].map(k => `${k} meia-vida: ${(100 / 2 ** k).toLocaleString('pt-BR')}% restante`)

export default function Geral() {
  const [aba, setAba] = useState('tab')
  return (
    <div className="geral">
      <h2>Laboratório do átomo</h2>
      <div className="abas grandes">{[['tab', 'Tabela periódica'], ['mont', 'Montar átomo'], ['lig', 'Ligações']].map(([k, t]) => <button key={k} aria-pressed={aba === k} onClick={() => setAba(k)}>{t}</button>)}</div>
      {aba === 'tab' ? <Tabela /> : aba === 'mont' ? <Montador /> : <Ligacao />}
      <h2 className="gap">Para estudar</h2>
      <div className="aulas">{LICOES.map(([t, x], i) => <details key={t} open={i === 0}><summary>{t}</summary><p>{x}</p></details>)}
        <details><summary>Radioatividade e meia-vida</summary><p>Meia-vida é o tempo para metade dos núcleos se desintegrar. Alfa (α) é um núcleo de hélio, beta (β) é um elétron emitido do núcleo, gama (γ) é radiação sem massa. O carbono-14 (5 730 anos) data fósseis, e o iodo-131 trata a tireoide.</p><ul>{meia.map(x => <li key={x}>{x}</li>)}</ul></details></div>
    </div>
  )
}
