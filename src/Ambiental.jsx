import { useState } from 'react'
import './ambiental.css'
import Vale from './Vale.jsx'

/* Cada decisão soma em: clima (gases estufa), acida (SOx e NOx), rio (carga poluente). */
const DECISOES = {
  energia: ['Energia', [['Usina a carvão', 3, 3, 0], ['Gás natural', 2, 1, 0], ['Sol e vento', 0, 0, 0]]],
  transporte: ['Transporte', [['Carros a diesel', 2, 2, 0], ['Carros a etanol', 1, 1, 0], ['Ônibus elétrico', 0, 0, 0]]],
  filtro: ['Chaminé da fábrica', [['Sem filtro', 1, 3, 1], ['Com calcário no filtro', 1, 0, 0]]],
  esgoto: ['Esgoto', [['Direto no rio', 1, 0, 3], ['Estação de tratamento', 0, 0, 0]]],
  campo: ['Lavoura', [['Adubo em excesso', 1, 1, 3], ['Adubação na medida', 0, 0, 0]]],
  lixo: ['Lixo', [['Lixão a céu aberto', 2, 0, 2], ['Aterro que queima o biogás', 0, 0, 0]]],
}

const DOSSIES = {
  estufa: ['Efeito estufa e aquecimento global', ['Sol aquece o solo', 'Solo devolve calor (infravermelho)', 'CO₂, CH₄ e N₂O retêm parte dele', 'Planeta esquenta'], 'O efeito estufa é natural e necessário. O problema é o excesso. O metano retém muito mais calor por molécula que o CO₂ e vem de lixões, gado e alagados.', 'Não confunda com o buraco na camada de ozônio.'],
  chuva: ['Chuva ácida', ['Queima de combustível com enxofre', 'SO₂ e NOx sobem', 'SO₃ + H₂O → H₂SO₄', 'Chuva com pH abaixo de 5,6'], 'A chuva comum já é um pouco ácida por causa do CO₂. A ácida corrói mármore (CaCO₃), mata florestas e acidifica lagos. O filtro com calcário captura o SO₂: CaCO₃ + SO₂ → CaSO₃ + CO₂.', 'pH 5,6 é o limite, e não 7.'],
  smog: ['Ar das cidades', ['Motores emitem NOx, CO e hidrocarbonetos', 'Luz solar quebra o NO₂', 'Forma-se ozônio perto do chão', 'Névoa irritante'], 'O CO se liga à hemoglobina e impede o transporte de oxigênio. O catalisador do carro converte CO em CO₂ e NOx em N₂. Na inversão térmica, o ar frio fica preso embaixo e a poluição se acumula.', 'Ozônio é bom lá no alto e ruim perto de nós.'],
  rio: ['Eutrofização', ['Esgoto e adubo levam N e P', 'Algas se multiplicam', 'A luz é bloqueada e elas morrem', 'Bactérias consomem o O₂ e os peixes morrem'], 'A DBO mede o oxigênio que as bactérias precisam para decompor a matéria orgânica: quanto maior, mais poluída a água. Metais pesados como mercúrio se acumulam e ficam mais concentrados no topo da cadeia.', 'Tratamento de água: coagulação, floculação, decantação, filtração e cloração.'],
  ozonio: ['Camada de ozônio', ['CFC chega à estratosfera', 'Radiação UV solta um Cl', 'Cl + O₃ → ClO + O₂', 'O Cl se regenera e repete'], 'Um único átomo de cloro destrói milhares de moléculas de ozônio, pois age como catalisador. O Protocolo de Montreal restringiu os CFCs.', 'O ozônio filtra UV; não tem a ver com reter calor.'],
}

const CASOS = [
  ['O lago verde', 'Em poucas semanas o lago ficou verde, cheirando mal e com peixes boiando. Ao lado há uma plantação recém-adubada.', ['Chuva ácida', 'Eutrofização', 'Buraco no ozônio'], 1, 'O adubo trouxe nitrogênio e fósforo. As algas explodiram e a decomposição consumiu o oxigênio.'],
  ['A estátua que derrete', 'Uma estátua de mármore perde os detalhes ano após ano. A cidade tem usinas que queimam carvão.', ['Ácidos formados de SO₂', 'Metano do lixo', 'CFC de geladeiras'], 0, 'CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂. O mármore vai sendo consumido.'],
  ['Manhã cinzenta', 'No inverno, sem vento, hospitais lotam com problemas respiratórios. Ao meio-dia o ar melhora.', ['Eutrofização', 'Inversão térmica', 'Maré negra'], 1, 'O ar frio preso perto do solo não sobe. Quando o sol aquece o chão, a circulação volta.'],
]

export default function Ambiental() {
  const [esc, setEsc] = useState({ energia: 0, transporte: 0, filtro: 0, esgoto: 0, campo: 0, lixo: 0 })
  const [foco, setFoco] = useState('estufa')
  const [resp, setResp] = useState({})
  const soma = i => Object.entries(esc).reduce((s, [k, v]) => s + DECISOES[k][1][v][i], 0)
  const clima = soma(1), acida = soma(2), rio = Math.min(9, soma(3))
  const saude = Math.round(100 - (clima + acida + rio) / 28 * 100)
  const [titulo, cadeia, texto, pegadinha] = DOSSIES[foco]
  return (
    <div className="amb">
      <h2>O vale está nas suas mãos</h2>
      <p>Mude as decisões da cidade e veja o cenário reagir. Toque nos pontos de interrogação para entender a química de cada problema.</p>
      <Vale esc={esc} clima={clima} acida={acida} rio={rio} foco={foco} setFoco={setFoco} />
      <div className="saude" aria-live="polite"><b>Saúde do vale: {saude}%</b><span><i style={{ width: saude + '%', background: saude > 70 ? '#3ecf8e' : saude > 35 ? '#ffd35c' : '#ff5f6d' }} /></span><em>{saude === 100 ? 'Vale recuperado. Note que toda escolha tem custo na vida real.' : saude > 60 ? 'Melhorando.' : 'O vale pede socorro.'}</em></div>
      <div className="decisoes">{Object.entries(DECISOES).map(([k, [nome, ops]]) => (
        <fieldset key={k}><legend>{nome}</legend>{ops.map(([o], i) => <button key={o} aria-pressed={esc[k] === i} onClick={() => setEsc({ ...esc, [k]: i })}>{o}</button>)}</fieldset>
      ))}</div>

      <h2 className="gap">Dossiê: {titulo}</h2>
      <div className="abas">{Object.entries(DOSSIES).map(([k, d]) => <button key={k} aria-pressed={k === foco} onClick={() => setFoco(k)}>{d[0].split(' e ')[0]}</button>)}</div>
      <ol className="cadeia">{cadeia.map(x => <li key={x}>{x}</li>)}</ol>
      <p className="texto">{texto}</p>
      <p className="pegadinha"><b>Pegadinha do ENEM</b> {pegadinha}</p>

      <h2 className="gap">Casos para investigar</h2>
      <div className="casos">{CASOS.map(([nome, pista, ops, certa, porque], c) => (
        <article key={nome}>
          <h3>{nome}</h3><p>{pista}</p>
          {ops.map((o, i) => <button key={o} className={resp[c] === i ? (i === certa ? 'certo' : 'errado') : ''} onClick={() => setResp({ ...resp, [c]: i })}>{o}</button>)}
          {resp[c] !== undefined && <p aria-live="polite">{resp[c] === certa ? 'Caso resolvido. ' + porque : 'Essa pista não fecha. Releia o cenário.'}</p>}
        </article>
      ))}</div>
    </div>
  )
}
