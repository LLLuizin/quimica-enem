import { useState } from 'react'
import { Card } from './ui.jsx'

export function Lab({ lab }) {
  const [v, setV] = useState(Object.fromEntries(lab.vars.map(x => [x.k, x.v])))
  const r = lab.calc(v)
  const h = 170 * r.fill
  return (
    <Card className="lab">
      <svg viewBox="0 0 220 260" role="img" aria-label={lab.titulo}>
        <clipPath id="cp"><path d="M50 30 V200 Q50 232 82 232 H138 Q170 232 170 200 V30 Z" /></clipPath>
        <rect x="50" y={232 - h} width="120" height={h} fill={r.color} clipPath="url(#cp)" style={{ transition: 'all .4s' }} />
        <path d="M50 30 V200 Q50 232 82 232 H138 Q170 232 170 200 V30" fill="none" stroke="#c4b5fd" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M44 30 H176" stroke="#c4b5fd" strokeWidth="4" strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map(k => (
          <circle key={k} cx={75 + k * 18} cy="200" r={3 + k % 3 * 1.6} fill="#fff" opacity=".55">
            <animate attributeName="cy" values={`215;${232 - h};${232 - h}`} dur={`${1.6 + k * .5}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
      <div>
        <span className="tag m">Na prática</span>
        <h3>{lab.titulo}</h3>
        <div className="formula">{lab.eq}</div>
        {lab.vars.map(x => (
          <label key={x.k}>
            <b>{x.l}: {v[x.k]} {x.u}</b>
            <input type="range" min={x.min} max={x.max} step={x.step} value={v[x.k]} onChange={e => setV({ ...v, [x.k]: +e.target.value })} />
          </label>
        ))}
        <ol className="steps">{r.lines.map((l, i) => <li key={i}>{l}</li>)}</ol>
      </div>
    </Card>
  )
}

export function Questoes({ qs }) {
  const [res, setRes] = useState({})
  const pts = qs.filter((q, i) => res[i] === q.a).length
  return (
    <div className="quiz">
      {qs.map((q, i) => (
        <Card key={i} className="question">
          <span className="tag l">Questão {i + 1}</span>
          <h3>{q.q}</h3>
          {q.o.map((t, j) => (
            <button
              key={j}
              className={res[i] === undefined ? '' : j === q.a ? 'ok' : j === res[i] ? 'no' : ''}
              onClick={() => res[i] === undefined && setRes({ ...res, [i]: j })}
            >
              <span className="opt">{String.fromCharCode(65 + j)}</span>{t}
            </button>
          ))}
          {res[i] !== undefined && (
            <div className="tip">
              <span className="lbl">{res[i] === q.a ? 'Correto' : 'Quase'}</span>{q.e}
            </div>
          )}
        </Card>
      ))}
      {Object.keys(res).length === qs.length && <h3 className="score">Placar: {pts}/{qs.length}</h3>}
    </div>
  )
}
