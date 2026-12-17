# Lab do Bairro

Química para o ENEM, explicada com experimentos que você mexe com a mão.

**[Abrir o site](https://quimica-enem-byluizin.vercel.app)** · **[Ir direto para a Oficina de ligações](https://quimica-enem-byluizin.vercel.app/#termo)**

![Página inicial do Lab do Bairro](docs/home.png)

## A ideia

O ENEM costuma esconder uma pergunta de química dentro de um texto do cotidiano. Este site faz o caminho contrário: parte do cotidiano, explica a ideia em linguagem simples, deixa você mexer no experimento e só depois pede que resolva uma questão.

Cada matéria segue os mesmos três passos:

1. **Entenda.** Uma explicação sem decoreba, e cada fórmula explicada uma por uma.
2. **Veja acontecer.** Um experimento interativo em que você muda os valores e acompanha a conta.
3. **Treine.** Questões no estilo ENEM, com correção comentada.

São nove matérias: estequiometria, soluções, ácidos e bases, termoquímica, eletroquímica, química orgânica, cinética e equilíbrio, química ambiental e química geral. Quatro delas (orgânica, eletroquímica, cinética e soluções) têm cenas 3D feitas com Three.js.

Cada matéria tem endereço próprio. Por exemplo, `/#eletro` abre a Eletroquímica direto.

## O destaque: Oficina de ligações

Está na Termoquímica ([`/#termo`](https://quimica-enem-byluizin.vercel.app/#termo)) e é a parte de que mais gosto.

A conta que o ENEM cobra é sempre a mesma: **ΔH = energia gasta para quebrar as ligações − energia devolvida ao formar as novas**. Em vez de escrever isso no quadro, a Oficina deixa você fazer:

1. Você dá um palpite: a reação libera ou absorve calor?
2. Clica nas ligações dos reagentes, uma a uma. Cada clique rompe a ligação, solta os átomos e soma energia gasta.
3. Com tudo solto, clica nas ligações dos produtos para formá-los. Cada clique devolve energia.
4. No fim, o saldo vira o ΔH, o site diz se a reação é exotérmica ou endotérmica e confere o seu palpite.

<table>
  <tr>
    <td><img src="docs/oficina-meio.png" alt="Queima do metano no meio da reação, formando as ligações dos produtos"></td>
    <td><img src="docs/oficina-fim.png" alt="Queima do metano concluída, com ΔH de menos 802 kJ"></td>
  </tr>
  <tr>
    <td align="center"><sub>Meio da reação: os átomos já estão soltos e as ligações novas estão sendo formadas.</sub></td>
    <td align="center"><sub>Fim: ΔH = 2.648 − 3.450 = −802 kJ. Exotérmica.</sub></td>
  </tr>
</table>

São três reações, escolhidas para mostrar os dois sinais:

| Reação | ΔH | Para que serve |
| --- | --- | --- |
| H₂ + Cl₂ → 2 HCl | −183 kJ | A mais simples: duas ligações quebradas, duas formadas |
| CH₄ + 2 O₂ → CO₂ + 2 H₂O | −802 kJ | O gás do fogão queimando. Seis ligações quebradas e seis formadas |
| N₂ + O₂ → 2 NO | +181 kJ | Endotérmica: a ligação N≡N é tão forte que o raio precisa fornecer energia |

### Como funciona por dentro

- **O estado é só uma lista.** O componente guarda quais ligações já foram feitas. Tudo o mais é calculado a partir dela: a posição de cada átomo, os medidores de energia, o gráfico, a tabela e o veredito.
- **Cada átomo conhece três posições**: onde começa, onde fica solto e onde termina. A posição atual depende das ligações dele: se todas as ligações novas já existem, ele está no produto; se as antigas já foram quebradas, está solto; senão, continua no reagente. O movimento é só `transition` de CSS em `transform`, sem biblioteca de animação.
- **Os átomos soltos não são sorteados.** Cada um fica a meio caminho entre o reagente e o produto, e um passo de relaxamento afasta os que se sobrepõem. Sem isso, as ligações em formação viravam linhas longas cruzando a tela.
- **Dá para usar só com o teclado.** Cada ligação é um botão de verdade (`role="button"`, Enter e Espaço), e as animações respeitam `prefers-reduced-motion`.

## Decisões de projeto

- **Poucas dependências.** React 18, Vite 5, Three.js e Lenis (scroll suave). Só isso em produção.
- **Sem router.** A matéria atual é um estado do React, espelhado no hash da URL. Basta para o que o site precisa.
- **CSS escrito à mão**, sem framework. As cores e espaçamentos são variáveis CSS, e cada seção maior tem o próprio arquivo de estilo.
- **Three.js só onde ajuda.** As cenas 3D ficam nos tópicos em que profundidade ajuda a entender. O resto é SVG e CSS.

## Rodando localmente

```bash
git clone https://github.com/LLLuizin/quimica-enem.git
cd quimica-enem
npm install
npm run dev
```

O site abre em `http://localhost:5173`. Para gerar a versão de produção: `npm run build`.

## Estrutura

```
src/
  data.js, content.js    matérias, textos, fórmulas e questões
  Root.jsx               navegação, página inicial e layout das matérias
  ui.jsx                 componentes compartilhados (Reveal, Magnetic, Card, Nav)
  Termoquimica.jsx       aula de termoquímica
  TermoLab.jsx           a Oficina de ligações
  <Materia>.jsx          uma por matéria, com seus experimentos e questões
  *.css                  estilos por seção
```

## O que ainda falta

- Um modo **Lei de Hess**, em que o aluno inverte e multiplica equações até chegar no ΔH pedido.
- Mais reações na Oficina, como a formação da água e da amônia.
- Uma questão do ENEM ao final de cada reação da Oficina.
- Testes automatizados. Hoje não há nenhum.
- As energias de ligação são valores médios de tabela, então o ΔH calculado pode diferir um pouco do valor medido em laboratório. É o que o ENEM faz, mas vale deixar claro.

## Feito por

Luiz Felippe Fuly Netto da Silva (Luizin), [@LLLuizin](https://github.com/LLLuizin).

Contato: [lfelippenetto@gmail.com](mailto:lfelippenetto@gmail.com)
