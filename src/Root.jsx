import { useState } from 'react'
import { TOPICS } from './data.js'
import { EXTRA } from './content.js'
import { Lab, Questoes } from './App.jsx'
import Ilu from './Ilu.jsx'
import TopicCards from './Cards.jsx'
import Estequiometria from './Estequiometria.jsx'
import AcidosBases from './AcidosBases.jsx'
import Solucoes from './Solucoes.jsx'
import Termoquimica from './Termoquimica.jsx'
import Eletroquimica from './Eletroquimica.jsx'
import Organica from './Organica.jsx'
import Cinetica from './Cinetica.jsx'
import Ambiental from './Ambiental.jsx'
import Geral from './Geral.jsx'
import { Reveal, Card, Magnetic, Nav, BackToTop, Arrow, pad } from './ui.jsx'
import { scrollToTop } from './smooth.js'

const PASSOS = [
  ['Entenda', 'Cada matéria começa com uma explicação em linguagem simples, sem decoreba.'],
  ['Veja acontecer', 'Mexa nos controles de um experimento do dia a dia e acompanhe a conta.'],
  ['Treine', 'Questões estilo ENEM com correção comentada para você aprender errando.'],
]
const DIA = [
  ['Cozinha', 'Bolo crescendo, carne dourando e leite azedando são reações químicas.'],
  ['Celular', 'A bateria é uma pilha recarregável de íons de lítio.'],
  ['Limpeza', 'Sabão é uma molécula com uma ponta que ama água e outra que ama gordura.'],
  ['Planeta', 'Chuva ácida, efeito estufa e água tratada: química em escala global.'],
]

const FLASK = 'M145 56 H215 V140 L282 272 Q294 304 258 304 H102 Q66 304 78 272 L145 140 Z'

function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 360 360" aria-hidden="true">
      <defs>
        <linearGradient id="h-liq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c4b5fd" /><stop offset="1" stopColor="#6d28d9" /></linearGradient>
        <linearGradient id="h-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".26" /><stop offset="1" stopColor="#fff" stopOpacity=".03" /></linearGradient>
        <radialGradient id="h-halo"><stop offset="0" stopColor="#8b5cf6" stopOpacity=".5" /><stop offset="1" stopColor="#8b5cf6" stopOpacity="0" /></radialGradient>
        <clipPath id="h-flask"><path d={FLASK} /></clipPath>
      </defs>
      <circle cx="180" cy="190" r="175" fill="url(#h-halo)" />
      <circle cx="180" cy="190" r="152" fill="none" stroke="rgba(167,139,250,.28)" strokeDasharray="2 9" strokeLinecap="round" />
      <circle cx="180" cy="190" r="116" fill="none" stroke="rgba(167,139,250,.14)" />
      <g clipPath="url(#h-flask)">
        <rect x="60" y="214" width="240" height="110" fill="url(#h-liq)" />
        {[0, 1, 2, 3].map(k => (
          <circle key={k} cx={150 + k * 20} cy="290" r={4 + (k % 2) * 2} fill="#fff" opacity=".6">
            <animate attributeName="cy" values="296;222;222" dur={`${2.2 + k * .6}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values=".7;.7;0" dur={`${2.2 + k * .6}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </g>
      <path d={FLASK} fill="url(#h-glass)" stroke="#c4b5fd" strokeWidth="3" strokeLinejoin="round" />
      <path d="M134 56 H226" stroke="#c4b5fd" strokeWidth="5" strokeLinecap="round" />
      <circle r="7" fill="#e9d5ff">
        <animateMotion dur="9s" repeatCount="indefinite" path="M180 38 a152 152 0 1 1 -0.1 0" />
      </circle>
      <circle r="4.5" fill="#a78bfa">
        <animateMotion dur="6s" repeatCount="indefinite" path="M180 74 a116 116 0 1 0 0.1 0" />
      </circle>
    </svg>
  )
}

function Home({ go }) {
  return (
    <main className="home">
      <section className="hero">
        <div>
          <Reveal as="span" className="tag t">Química · ENEM</Reveal>
          <Reveal as="h1" delay={80}>A química <em>já está</em> na sua casa.</Reveal>
          <Reveal as="p" delay={160} className="lead">
            O Lab do Bairro é um site para estudar as matérias de química que mais caem no ENEM, entendendo de verdade o porquê das fórmulas, vendo as reações acontecerem e treinando com questões.
          </Reveal>
          <Reveal delay={240}>
            <Magnetic onClick={() => go(TOPICS[0].id)}>Começar a estudar <Arrow /></Magnetic>
          </Reveal>
        </div>
        <Reveal v="zoom" delay={260}><HeroArt /></Reveal>
      </section>

      <Reveal as="h2">Como funciona</Reveal>
      <div className="grid">
        {PASSOS.map(([t, d], i) => (
          <Reveal key={t} delay={i * 140}>
            <Card><span className="num">{pad(i + 1)}</span><h3>{t}</h3><p>{d}</p></Card>
          </Reveal>
        ))}
      </div>

      <Reveal as="h2" className="gap">Por que estudar química?</Reveal>
      <Reveal as="p" className="lead">Porque ela explica o que acontece ao seu redor, e o ENEM adora cobrar assim: um texto do cotidiano e uma pergunta de química escondida nele.</Reveal>
      <div className="grid">
        {DIA.map(([t, d], i) => (
          <Reveal key={t} delay={i * 120}>
            <Card><h3>{t}</h3><p>{d}</p></Card>
          </Reveal>
        ))}
      </div>

      <Reveal as="h2" className="gap">Escolha uma matéria</Reveal>
      <TopicCards go={go} />
    </main>
  )
}

export default function Root() {
  const [id, setId] = useState(() => { const h = location.hash.slice(1); return TOPICS.some(x => x.id === h) ? h : 'home' })
  const go = k => { setId(k); history.replaceState(null, '', k === 'home' ? location.pathname : '#' + k); scrollToTop() }
  const idx = TOPICS.findIndex(x => x.id === id)
  const t = TOPICS[idx], ex = t && EXTRA[t.id]
  return (
    <>
      <Nav onHome={() => go('home')} />
      {id === 'home' ? <div className="shell1"><Home go={go} /></div> : (
        <div className="shell">
          <aside>
            <button className="side" onClick={() => go('home')}><span className="n">←</span> Início</button>
            {TOPICS.map((x, i) => (
              <button key={x.id} className={'side' + (x.id === id ? ' on' : '')} style={{ '--c': x.cor }} onClick={() => go(x.id)}>
                <span className="n">{pad(i + 1)}</span> {x.nome}
              </button>
            ))}
          </aside>
          <main key={t.id}>
            <header className="topic" style={{ '--c': t.cor }}>
              <div><h1>{t.nome}</h1><p>{t.intro}</p></div>
              <span className="idx">{pad(idx + 1)}</span>
            </header>
            {t.id === 'este' ? <Estequiometria /> : t.id === 'acbase' ? <AcidosBases /> : t.id === 'solu' ? <Solucoes /> : t.id === 'termo' ? <Termoquimica /> : t.id === 'eletro' ? <Eletroquimica /> : t.id === 'org' ? <Organica /> : t.id === 'cin' ? <Cinetica /> : t.id === 'amb' ? <Ambiental /> : t.id === 'geral' ? <Geral /> : <>
            <Reveal as="h2">1 · Entenda a ideia</Reveal>
            <Reveal v="zoom"><Ilu id={t.id} /></Reveal>
            <Reveal as="p" className="aula">{ex.aula}</Reveal>
            <Reveal v="left" className="tip"><span className="lbl">No dia a dia</span>{ex.dia}</Reveal>
            <Reveal as="h2" className="gap">2 · As fórmulas, uma por uma</Reveal>
            <div className="grid">
              {ex.f.map(([f, n, e], i) => (
                <Reveal key={f} delay={i * 140}>
                  <Card><span className="tag m">{n}</span><div className="formula">{f}</div><p>{e}</p></Card>
                </Reveal>
              ))}
            </div>
            {t.dicas.map((d, i) => <Reveal key={d} v={i % 2 ? 'right' : 'left'} className="tip"><span className="lbl">Dica</span>{d}</Reveal>)}
            <Reveal as="h2" className="gap">3 · Veja acontecer</Reveal>
            <Reveal v="zoom"><Lab key={t.id} lab={t.lab} /></Reveal>
            </>}
            <Reveal as="h2" className="gap">{['este', 'solu', 'acbase', 'termo', 'eletro', 'org', 'cin', 'amb', 'geral'].includes(t.id) ? '' : '4 · '}Questões estilo ENEM</Reveal>
            <Reveal><Questoes key={t.id + 'q'} qs={t.qs} /></Reveal>
          </main>
        </div>
      )}
      <BackToTop />
      <footer>
        <span className="rights">© 2026 Lab do Bairro · Química para o ENEM. Todos os direitos reservados.</span>
        <span className="dev">dev: by <b>Luizin</b></span>
      </footer>
    </>
  )
}
