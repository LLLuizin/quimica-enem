/* [nome, antes, grupo, depois, como reconhecer, nome termina em, exemplos, atenção no ENEM] */
const FUNCOES = [
  ['Hidrocarboneto', '', 'CH₃–CH₂–CH₃', '', 'Só carbono e hidrogênio.', '-o', ['Metano (CH₄): gás natural e biogás de lixões', 'Butano (C₄H₁₀): botijão de cozinha e isqueiro', 'Eteno (C₂H₄): amadurece frutas e vira plástico', 'Etino (C₂H₂): maçarico de solda'], 'É apolar: não se mistura com água. Por isso o petróleo derramado flutua.'],
  ['Álcool', 'CH₃–CH₂', '–OH', '', 'OH preso a um carbono que só faz ligações simples.', '-ol', ['Etanol: combustível, bebidas e álcool em gel', 'Metanol: muito tóxico, usado na produção de biodiesel', 'Glicerol: três OH, hidratante em cosméticos'], 'Faz ligação de hidrogênio, então os pequenos se misturam com água.'],
  ['Fenol', 'Anel–', 'OH', '', 'OH preso direto no anel aromático.', 'prefixo hidroxi ou fenol', ['Fenol comum: matéria-prima de resinas', 'Cresóis: desinfetantes do tipo creolina', 'Eugenol: aroma do cravo, usado por dentistas'], 'Não confunda com álcool. O fenol tem caráter ácido.'],
  ['Éter', 'CH₃–CH₂', '–O–', 'CH₂–CH₃', 'Oxigênio entre dois carbonos.', 'éter ... ílico', ['Éter etílico: antigo anestésico', 'Éter metílico: propelente de aerossóis', 'Anetol: aroma de anis e erva-doce'], 'É isômero de função dos álcoois.'],
  ['Aldeído', 'CH₃–', 'CHO', '', 'C=O na ponta da cadeia, com um H.', '-al', ['Metanal (formol): conservação de tecidos, cancerígeno', 'Etanal: formado no fígado, ligado à ressaca', 'Vanilina: aroma de baunilha'], 'Forma-se pela oxidação de um álcool da ponta.'],
  ['Cetona', 'CH₃–', 'CO', '–CH₃', 'C=O entre dois carbonos.', '-ona', ['Propanona (acetona): removedor de esmalte', 'Butanona: solvente de colas', 'Progesterona: hormônio com grupos cetona'], 'Aparece no hálito de quem tem diabetes descompensado.'],
  ['Ácido carboxílico', 'CH₃–', 'COOH', '', 'C=O e OH no mesmo carbono.', 'ácido ... -oico', ['Ácido etanoico: vinagre', 'Ácido metanoico: ardência da picada de formiga', 'Ácido cítrico: limão e laranja'], 'É ácido fraco: reage com bases formando sais, como no sabão.'],
  ['Éster', 'CH₃–', 'COO', '–CH₂–CH₃', 'COO ligando duas partes com carbono.', '-oato de -ila', ['Etanoato de etila: solvente de esmalte', 'Acetato de isopentila: aroma de banana', 'Óleos e gorduras: triésteres de glicerol'], 'Ácido + álcool gera éster e água. É a base do biodiesel.'],
  ['Amina', 'CH₃–', 'NH₂', '', 'Nitrogênio ligado a carbono, sem C=O vizinho.', '-amina', ['Metilamina: cheiro de peixe', 'Anilina: fabricação de corantes', 'Nicotina e cafeína: contêm nitrogênio'], 'É básica. Limão tira o cheiro de peixe porque neutraliza a amina.'],
  ['Amida', 'CH₃–', 'CONH₂', '', 'Nitrogênio ligado direto a um C=O.', '-amida', ['Ureia: fertilizante, eliminada na urina', 'Paracetamol: analgésico', 'Náilon e proteínas: cadeias de amidas'], 'A ligação peptídica das proteínas é uma amida.'],
  ['Haleto orgânico', 'CH₃–CH₂–', 'Cl', '', 'F, Cl, Br ou I no lugar de um H.', 'cloro-, bromo-...', ['Clorofórmio: antigo anestésico', 'CFCs: destroem a camada de ozônio', 'DDT: inseticida que se acumula na cadeia alimentar'], 'Muito cobrado junto com meio ambiente e bioacumulação.'],
]

const DESAFIOS = [
  ['Aspirina', 'C₆H₄(COOH)–O–CO–CH₃', 'Anel aromático, ácido carboxílico (COOH) e éster (O–CO).'],
  ['Paracetamol', 'HO–C₆H₄–NH–CO–CH₃', 'Fenol (OH no anel) e amida (NH–CO). Não é álcool nem amina.'],
  ['Vanilina', 'C₆H₃(CHO)(OCH₃)(OH)', 'Aldeído (CHO), éter (OCH₃) e fenol (OH).'],
  ['Glicina', 'H₂N–CH₂–COOH', 'Amina e ácido carboxílico: é um aminoácido.'],
]

export default function FuncoesOrg() {
  return (
    <>
      <h2 className="gap">Funções orgânicas, uma a uma</h2>
      <p>O pedaço colorido de cada fórmula é o que você precisa reconhecer.</p>
      <div className="funcoes">
        {FUNCOES.map(([nome, a, g, d, como, fim, exemplos, atencao]) => (
          <article key={nome}>
            <h3>{nome}</h3>
            <p className="formula">{a}<mark>{g}</mark>{d}</p>
            <p><b>Como reconhecer:</b> {como}</p>
            <p><b>No nome:</b> {fim}</p>
            <ul>{exemplos.map(x => <li key={x}>{x}</li>)}</ul>
            <p className="atencao">{atencao}</p>
          </article>
        ))}
      </div>
      <h2 className="gap">Treine o olhar</h2>
      <p>Tente achar as funções antes de abrir a resposta.</p>
      <div className="aulas">{DESAFIOS.map(([nome, formula, resposta]) => <details key={nome}><summary>{nome}: {formula}</summary><p className="ex">{resposta}</p></details>)}</div>
    </>
  )
}
