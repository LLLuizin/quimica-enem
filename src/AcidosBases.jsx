import Bancada from './Bancada.jsx'
import './estequio.css'

const AULA = [
  ['O que é ácido e o que é base', 'Para Arrhenius, ácido libera H⁺ na água e base libera OH⁻. Para Brønsted-Lowry, que é mais amplo, ácido doa H⁺ e base recebe H⁺. Por isso a amônia é base mesmo sem ter OH na fórmula.', 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻'],
  ['Forte não é o mesmo que concentrado', 'Força é a fração que ioniza. Concentração é quanto há por litro. HCl, H₂SO₄ e HNO₃ são fortes; acético e carbônico são fracos. Quanto maior o Ka, mais forte o ácido.', 'Vinagre concentrado continua sendo ácido fraco.'],
  ['A escala de pH', 'pH = −log[H⁺]. Cada unidade vale um fator de 10. A 25 °C, pH + pOH = 14. Diluir um ácido aproxima o pH de 7, mas nunca o transforma em base.', 'Passar de pH 2 para pH 4 reduz o H⁺ em 100 vezes.'],
  ['Neutralização e titulação', 'H⁺ e OH⁻ formam água, e os outros íons formam o sal. Na titulação, o ponto de equivalência é quando os mols de H⁺ e OH⁻ se igualam: Ma × Va = Mb × Vb para um H⁺ e um OH⁻.', '25 mL de ácido 0,1 mol/L pedem 25 mL de NaOH 0,1 mol/L.'],
  ['Hidrólise de sais', 'Nem todo sal é neutro. O íon que veio de um parceiro fraco reage com a água. Ácido forte com base fraca dá sal ácido; ácido fraco com base forte dá sal básico.', 'NaHCO₃ é básico, NH₄Cl é ácido e NaCl é neutro.'],
  ['Solução tampão', 'Um ácido fraco junto do seu sal resiste a mudanças de pH, pois um consome o OH⁻ e o outro consome o H⁺ que chegam.', 'O par H₂CO₃ e HCO₃⁻ mantém o sangue perto de pH 7,4.'],
  ['Óxidos e meio ambiente', 'Óxidos de ametais (CO₂, SO₂, NO₂) formam ácidos com água. Óxidos de metais (CaO, Na₂O) formam bases. É a origem da chuva ácida e a razão da calagem do solo.', 'Calcário e cal corrigem solos ácidos antes do plantio.'],
]

export default function AcidosBases() {
  return (
    <>
      <h2>Entenda a matéria</h2>
      <div className="aulas">{AULA.map(([t, txt, ex], i) => <details key={t} open={i === 0}><summary>{t}</summary><p>{txt}</p><p className="ex">{ex}</p></details>)}</div>
      <h2 className="gap">Bancada de titulação</h2>
      <Bancada />
    </>
  )
}
