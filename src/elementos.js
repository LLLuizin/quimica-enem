const SIM = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ')
const SINT = 'Artificial, produzido em aceleradores; dura frações de segundo'
const DADOS = `Hidrogênio~1.008~2.20~Água, açúcares e todo ser vivo; combustível de foguetes
Hélio~4.003~0~Gás do ar e do gás natural; balões e ressonância magnética
Lítio~6.94~0.98~Salares e espodumênio; baterias de celular e de carro
Berílio~9.012~1.57~Berilo (esmeralda e água-marinha); ligas leves
Boro~10.81~2.04~Bórax; vidro Pyrex e produtos de limpeza
Carbono~12.011~2.55~Diamante, grafite do lápis, carvão, CO₂ e seres vivos
Nitrogênio~14.007~3.04~78% do ar; fertilizantes e proteínas
Oxigênio~15.999~3.44~21% do ar, água e rochas; respiração
Flúor~18.998~3.98~Fluorita; creme dental e frigideira antiaderente
Neônio~20.18~0~Traços no ar; letreiros luminosos
Sódio~22.99~0.93~Sal de cozinha (NaCl) e água do mar; bicarbonato
Magnésio~24.305~1.31~Água do mar e clorofila; leite de magnésia, fogos de artifício
Alumínio~26.982~1.61~Bauxita; latas, panelas e papel-alumínio
Silício~28.085~1.90~Areia e quartzo; vidro, chips e cimento
Fósforo~30.974~2.19~Rochas fosfáticas e ossos; fertilizantes, palito de fósforo
Enxofre~32.06~2.58~Vulcões e petróleo; ácido sulfúrico, pólvora, pneus
Cloro~35.45~3.16~Sal marinho; água sanitária e piscinas
Argônio~39.948~0~1% do ar; lâmpadas e soldagem
Potássio~39.098~0.82~Banana, solo e silvita; fertilizante NPK
Cálcio~40.078~1.00~Calcário, giz, mármore, ossos e leite
Escândio~44.956~1.36~Muito disperso; bicicletas e tacos leves
Titânio~47.867~1.54~Rutilo e ilmenita; próteses, tinta branca, protetor solar
Vanádio~50.942~1.63~Minerais e petróleo; aço de ferramentas
Cromo~51.996~1.66~Cromita; cromagem e aço inox
Manganês~54.938~1.55~Pirolusita; pilhas e aço
Ferro~55.845~1.83~Hematita e magnetita; aço e hemoglobina do sangue
Cobalto~58.933~1.88~Com níquel e cobre; baterias, azul de cerâmica, vitamina B12
Níquel~58.693~1.91~Minérios; moedas, inox e baterias
Cobre~63.546~1.90~Calcopirita e cobre nativo; fios, moedas e panelas
Zinco~65.38~1.65~Esfalerita; galvanização, pilhas e protetor solar
Gálio~69.723~1.81~Traços na bauxita; LEDs, derrete na mão
Germânio~72.63~2.01~Traços em minério de zinco; fibra óptica
Arsênio~74.922~2.18~Arsenopirita; veneno e contaminante de poços
Selênio~78.971~2.55~Solo; castanha-do-pará e xampu anticaspa
Bromo~79.904~2.96~Água do mar; líquido, retardante de chamas
Criptônio~83.798~3.00~Traços no ar; lâmpadas e flashes
Rubídio~85.468~0.82~Lepidolita; relógios atômicos
Estrôncio~87.62~0.95~Celestita; vermelho dos fogos de artifício
Ítrio~88.906~1.22~Terras raras; LEDs e telas
Zircônio~91.224~1.33~Zircão; reatores e joias
Nióbio~92.906~1.6~Pirocloro (o Brasil tem a maior reserva); aço de gasodutos
Molibdênio~95.95~2.16~Molibdenita; aços especiais
Tecnécio~98~1.9~Artificial; exames de medicina nuclear
Rutênio~101.07~2.2~Raro, junto da platina; contatos elétricos
Ródio~102.91~2.28~Raro; conversor catalítico de carros
Paládio~106.42~2.20~Junto da platina; catalisadores e eletrônicos
Prata~107.87~1.93~Prata nativa e argentita; joias, espelhos e talheres
Cádmio~112.41~1.69~Junto do zinco; pilhas Ni-Cd (tóxico)
Índio~114.82~1.78~Junto do zinco; telas de celular
Estanho~118.71~1.96~Cassiterita; lata de conserva e solda
Antimônio~121.76~2.05~Estibnita; retardante de chamas e baterias
Telúrio~127.6~2.1~Raro; painéis solares
Iodo~126.9~2.66~Algas e sal iodado; tintura de iodo e tireoide
Xenônio~131.29~2.6~Traços no ar; faróis de carro e anestesia
Césio~132.91~0.79~Polucita; relógios atômicos
Bário~137.33~0.89~Barita; contraste de radiografia, fogos verdes
Lantânio~138.91~1.10~Monazita; lentes de câmera e baterias
Cério~140.12~1.12~Monazita; pedra de isqueiro
Praseodímio~140.91~1.13~Monazita; vidros amarelos e ímãs
Neodímio~144.24~1.14~Monazita; ímãs de fones e turbinas eólicas
Promécio~145~1.13~Artificial; tintas luminosas antigas
Samário~150.36~1.17~Monazita; ímãs potentes
Európio~151.96~1.2~Terras raras; vermelho das telas e das notas de euro
Gadolínio~157.25~1.2~Terras raras; contraste de ressonância
Térbio~158.93~1.1~Terras raras; lâmpadas verdes
Disprósio~162.5~1.22~Terras raras; ímãs de motores elétricos
Hólmio~164.93~1.23~Terras raras; lasers médicos
Érbio~167.26~1.24~Terras raras; fibra óptica
Túlio~168.93~1.25~Terras raras; raios X portáteis
Itérbio~173.05~1.1~Terras raras; relógios atômicos
Lutécio~174.97~1.27~Terras raras; exames PET
Háfnio~178.49~1.3~Junto do zircônio; processadores
Tântalo~180.95~1.5~Coltan; capacitores de celular
Tungstênio~183.84~2.36~Volframita; filamento de lâmpada e brocas
Rênio~186.21~1.9~Raro; turbinas de avião
Ósmio~190.23~2.2~Raro; o mais denso; ponta de caneta-tinteiro
Irídio~192.22~2.20~Raro, vindo de meteoritos; velas de ignição
Platina~195.08~2.28~Nativa e rara; joias e catalisadores
Ouro~196.97~2.54~Nativo em pepitas e rios; joias e eletrônicos
Mercúrio~200.59~2.00~Cinábrio; líquido, garimpo e termômetros antigos (tóxico)
Tálio~204.38~1.62~Traços em minérios; veneno clássico
Chumbo~207.2~2.33~Galena; baterias de carro e blindagem de raios X
Bismuto~208.98~2.02~Minérios de chumbo; remédio estomacal
Polônio~209~2.0~Traços em minério de urânio; radioativo
Astato~210~2.2~Raríssimo; radioativo
Radônio~222~0~Gás que sai do solo e das rochas; radioativo
Frâncio~223~0.7~Quase inexistente; radioativo
Rádio~226~0.9~Minérios de urânio; antigos relógios luminosos
Actínio~227~1.1~Traços em minério de urânio; radioativo
Tório~232.04~1.3~Monazita; camisas de lampião e reatores futuros
Protactínio~231.04~1.5~Traços em minério de urânio
Urânio~238.03~1.38~Uraninita; combustível nuclear
Netúnio~237~1.36~Artificial; subproduto de reatores
Plutônio~244~1.28~Artificial; bombas e satélites
Amerício~243~1.3~Artificial; detector de fumaça
Cúrio~247~1.3~Artificial; sondas espaciais
Berquélio~247~1.3~Artificial; só em laboratório
Califórnio~251~1.3~Artificial; fonte de nêutrons
Einstênio~252~1.3~Artificial; só em laboratório
Férmio~257~1.3~Artificial; só em laboratório
Mendelévio~258~1.3~Artificial; só em laboratório
Nobélio~259~1.3~Artificial; só em laboratório
Laurêncio~262~1.3~Artificial; só em laboratório
Rutherfórdio~267~0~${SINT}
Dúbnio~268~0~${SINT}
Seabórgio~269~0~${SINT}
Bóhrio~270~0~${SINT}
Hássio~277~0~${SINT}
Meitnério~278~0~${SINT}
Darmstácio~281~0~${SINT}
Roentgênio~282~0~${SINT}
Copernício~285~0~${SINT}
Nihônio~286~0~${SINT}
Fleróvio~289~0~${SINT}
Moscóvio~290~0~${SINT}
Livermório~293~0~${SINT}
Tenesso~294~0~${SINT}
Oganessônio~294~0~${SINT}`.split('\n')

export const periodo = z => (z <= 2 ? 1 : z <= 10 ? 2 : z <= 18 ? 3 : z <= 36 ? 4 : z <= 54 ? 5 : z <= 86 ? 6 : 7)
export const bloco_f = z => (z >= 57 && z <= 71) || (z >= 89 && z <= 103)
const grupo = z => (z === 1 ? 1 : z === 2 ? 18 : z <= 4 ? z - 2 : z <= 10 ? z + 8 : z <= 12 ? z - 10 : z <= 18 ? z : z <= 36 ? z - 18 : z <= 54 ? z - 36 : z <= 56 ? z - 54 : bloco_f(z) ? 3 : z <= 86 ? z - 68 : z <= 88 ? z - 86 : z - 100)
const GASES = new Set([1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86])

export const E = DADOS.map((l, i) => {
  const [n, m, en, onde] = l.split('~'), z = i + 1
  return { z, s: SIM[i], n, m: +m, en: +en, onde, p: periodo(z), g: grupo(z), f: bloco_f(z), estado: GASES.has(z) ? 'Gás' : z === 35 || z === 80 ? 'Líquido' : z === 85 || z === 87 || z >= 104 ? 'Desconhecido' : 'Sólido' }
})

const NAO = new Set([1, 2, 5, 6, 7, 8, 9, 10, 14, 15, 16, 17, 18, 32, 33, 34, 35, 36, 51, 52, 53, 54, 85, 86, 117, 118])
export const metal = e => !NAO.has(e.z)
export const FAM = e => e.z >= 57 && e.z <= 71 ? ['Lantanídeo', '#d4608f'] : e.z >= 89 && e.z <= 103 ? ['Actinídeo', '#b0508a'] : e.g === 1 && e.z !== 1 ? ['Alcalino', '#e0457b'] : e.z === 1 ? ['Hidrogênio', '#8c7fe0'] : e.g === 2 ? ['Alcalino-terroso', '#f08a3c'] : e.g <= 12 ? ['Metal de transição', '#5b8def'] : e.g === 13 ? ['Família do boro', '#3fb6a8'] : e.g === 14 ? ['Família do carbono', '#8bc34a'] : e.g === 15 ? ['Família do nitrogênio', '#c9b037'] : e.g === 16 ? ['Calcogênio', '#e6a23c'] : e.g === 17 ? ['Halogênio', '#b36be0'] : ['Gás nobre', '#7aa5c9']

const ORD = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6], ['5s', 2], ['4d', 10], ['5p', 6], ['6s', 2], ['4f', 14], ['5d', 10], ['6p', 6], ['7s', 2], ['5f', 14], ['6d', 10], ['7p', 6]]
const EXC = { 24: [['4s', '3d']], 29: [['4s', '3d']], 41: [['5s', '4d']], 42: [['5s', '4d']], 44: [['5s', '4d']], 45: [['5s', '4d']], 46: [['5s', '4d'], ['5s', '4d']], 47: [['5s', '4d']], 57: [['4f', '5d']], 58: [['4f', '5d']], 64: [['4f', '5d']], 78: [['6s', '5d']], 79: [['6s', '5d']], 89: [['5f', '6d']], 90: [['5f', '6d'], ['5f', '6d']], 91: [['5f', '6d']], 92: [['5f', '6d']], 93: [['5f', '6d']], 96: [['5f', '6d']], 103: [['6d', '7p']] }
export function distribuir(q) {
  const o = {}; for (const [k, m] of ORD) { const x = Math.min(m, Math.max(0, q)); if (x) o[k] = x; q -= m }
  ;(EXC[Object.values(o).reduce((a, b) => a + b, 0)] || []).forEach(([a, b]) => { o[a]--; o[b] = (o[b] || 0) + 1 })
  return Object.entries(o).filter(([, v]) => v > 0).sort((a, b) => (+a[0][0] * 10 + 'spdf'.indexOf(a[0][1])) - (+b[0][0] * 10 + 'spdf'.indexOf(b[0][1])))
}
export const camadas = d => { const c = [0, 0, 0, 0, 0, 0, 0]; d.forEach(([o, q]) => { c[+o[0] - 1] += q }); return c.filter(Boolean) }
export const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])
export const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])
/* elétrons de valência aproximados e carga do íon mais comum */
export const valencia = e => (e.z === 2 ? 2 : e.g === 1 ? 1 : e.g === 2 ? 2 : e.g >= 13 ? e.g - 10 : 2)
export const carga = e => (metal(e) ? (e.g === 13 && !e.f ? 3 : e.f ? 3 : e.g <= 2 ? e.g : 2) : e.g === 1 ? 1 : e.g === 14 ? 4 : 18 - e.g)
