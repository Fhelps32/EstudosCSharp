import type { Dia, Termo } from '../../../tipos.ts'
import licao from '../licoes/topico-06.md?raw'

const t = String.raw

const COMO_SE_COM_REPOSICAO = 'Esse é o valor **com** reposição. Aqui a primeira carta não volta: na segunda retirada há 51 cartas, e uma a menos do tipo que já saiu.'
const COMO_SE_SEM_REPOSICAO = 'Esse é o valor **sem** reposição. Aqui a carta volta ao baralho: a segunda retirada tem de novo 52 cartas, com a mesma composição.'
const SO_UMA_ORDEM = 'Esse valor vale para uma ordem só. "Em qualquer ordem" aceita também a ordem inversa, que tem a mesma chance: multiplique por 2.'

export const topico06: Dia = {
  numero: 6,
  titulo: 'Regras: complementar, soma e produto',
  resumo: 'Combinar probabilidades conhecidas: "não" (1 − P), "ou" de exclusivos (soma), "e" de independentes (produto), sem reposição, união geral e condicional.',
  assunto: 'Probabilidade',
  prioridade: 'fundamental',
  requisitos: [4, 5],
  intro: [
    'Com as regras deste tópico você calcula probabilidades a partir de outras, sem contar casos um a um. São três relações entre eventos, e cada uma tem sua conta: complementares (1 menos), mutuamente exclusivos (soma) e independentes (produto).',
    'A lista do professor cobra também a regra geral da união e a probabilidade condicional (questões 27, 35 e 37), que não aparecem nos slides. Elas estão no fim da lição.',
  ],
  estudar: [
    'Complementar: P + Q = 1, e o truque do "pelo menos um"',
    'Mutuamente exclusivos: P(A ou B) = P(A) + P(B)',
    'Independentes: P(A e B) = P(A) × P(B)',
    'Sem reposição: a segunda probabilidade é atualizada',
    '"Nessa ordem" × "em qualquer ordem"',
    'União geral e probabilidade condicional (cobradas na lista)',
    'Diferença entre exclusivos e independentes',
  ],
  roteiro: [
    { tempo: '0h00 – 0h45', atividade: 'Ler a lição e montar, à mão, a tabela de palavras-chave do resumo final.' },
    { tempo: '0h45 – 1h00', atividade: 'Visualização: mova os controles e veja quando a soma simples deixa de valer.' },
    { tempo: '1h00 – 2h15', atividade: 'Teste rápido e exercícios. As cartas com e sem reposição são as questões 3 e 4 dos Exercícios de Probabilidades.' },
  ],
  licao,
  aulas: [],
  leituras: [],
  material: [
    { fonte: 'Aula 8 · Probabilidade (PDF)', trecho: 'até a página 13', sobre: 'Anuncia eventos complementares, independentes e mutuamente exclusivos, mas o PDF termina na página 13 sem desenvolvê-los.' },
    { fonte: 'Aula 8 · Regras de probabilidade (PPTX)', trecho: 'slides 1 e 2', sobre: 'Mutuamente exclusivos (soma) e complementares (P + Q = 1), com o exemplo das cores dos carros.' },
    { fonte: 'Lista do 2º bimestre · formulário', trecho: 'coluna da direita', sobre: 'As três regras: exclusivos, independentes (produto) e complementares. Independentes só aparecem aqui e nos exercícios.' },
    { fonte: 'Exercícios de Probabilidades (DOCX)', trecho: 'questões 3 e 4', sobre: 'Duas cartas sem e com reposição: resolvidas nos exercícios deste tópico.' },
    { fonte: 'Lista do 2º bimestre · Parte 1', trecho: 'questões 14, 27, 31, 35 e 37', sobre: 'Complementar, "pelo menos um", união e condicional.' },
  ],
  quiz: [
    {
      pergunta: 'A probabilidade de um voo atrasar é 0,15. Qual a probabilidade de não atrasar?',
      opcoes: ['0,15', '0,85', '0,5', '1,15'],
      correta: 1,
      explicacao: t`Atrasar e não atrasar são complementares: $Q = 1 - P = 1 - 0{,}15 = 0{,}85$.`,
    },
    {
      pergunta: 'Um dado é lançado. Os eventos "sair 2" e "sair 5" são:',
      opcoes: ['Independentes', 'Mutuamente exclusivos', 'Complementares', 'Nenhuma das anteriores'],
      correta: 1,
      explicacao: t`Num único lançamento, não dá para sair 2 e 5 ao mesmo tempo: são mutuamente exclusivos. Não são complementares porque não cobrem $S$ (ficam de fora 1, 3, 4 e 6). Logo, $P(2 \text{ ou } 5) = \frac{1}{6} + \frac{1}{6} = \frac{1}{3}$.`,
    },
    {
      pergunta: 'Uma moeda honesta é lançada 4 vezes. Qual a probabilidade de sair pelo menos uma cara?',
      opcoes: [t`$\frac{1}{16}$`, t`$\frac{4}{16}$`, t`$\frac{15}{16}$`, t`$\frac{1}{2}$`],
      correta: 2,
      explicacao: t`O contrário de "pelo menos uma cara" é "nenhuma cara" (4 coroas), com chance $\left(\frac{1}{2}\right)^4 = \frac{1}{16}$. Então $P = 1 - \frac{1}{16} = \frac{15}{16}$.`,
    },
    {
      pergunta: 'Se A e B são mutuamente exclusivos, com $P(A) = 0{,}3$ e $P(B) = 0{,}4$, então A e B:',
      opcoes: [t`São independentes, porque $P(A \text{ e } B) = 0{,}12$`, t`Não são independentes, porque $P(A \text{ e } B) = 0 \neq 0{,}12$`, 'São complementares', t`Têm $P(A \text{ ou } B) = 0{,}12$`],
      correta: 1,
      explicacao: t`Exclusivos não acontecem juntos: $P(A \text{ e } B) = 0$. Para serem independentes, precisaria ser $0{,}3 \times 0{,}4 = 0{,}12$. Não é. Também não são complementares: $0{,}3 + 0{,}4 = 0{,}7 \neq 1$.`,
    },
    {
      pergunta: 'Duas cartas são retiradas sem reposição de um baralho de 52. A chance de a segunda ser um ás, sabendo que a primeira foi um ás, é:',
      opcoes: [t`$\frac{4}{52}$`, t`$\frac{3}{51}$`, t`$\frac{4}{51}$`, t`$\frac{3}{52}$`],
      correta: 1,
      explicacao: t`Saiu um ás e ele não voltou: sobram 51 cartas, com 3 ases. É a probabilidade atualizada que entra no produto: $P(\text{ás e ás}) = \frac{4}{52} \times \frac{3}{51}$.`,
    },
  ],
  tarefas: [],
  exercicios: [
    {
      id: 't6-carros',
      titulo: 'As cores dos carros',
      nivel: 'basico',
      fonte: 'Aula 8, exemplo dos carros',
      enunciado: 'Uma fábrica produz 8% dos carros na cor cinza, 12% em branco, 13% em preto e 20% em prata. Um carro é escolhido ao acaso. Calcule a probabilidade de ele ser:',
      itens: [
        { rotulo: 'a) De uma dessas quatro cores', resposta: { tipo: 'numero', valor: 0.53, tolerancia: 0.002, exibir: '0,53 = 53%', formato: 'decimal ou %', armadilhas: [{ valor: 0.000250, explicacao: 'Você multiplicou. "Uma dessas cores" é um "ou" entre eventos que se excluem (um carro tem uma cor só): some.' }] } },
        { rotulo: 'b) De nenhuma dessas cores', resposta: { tipo: 'numero', valor: 0.47, tolerancia: 0.002, exibir: '1 − 0,53 = 0,47', formato: 'decimal ou %' } },
        { rotulo: 'c) Cinza ou branco', resposta: { tipo: 'numero', valor: 0.2, tolerancia: 0.002, exibir: '0,08 + 0,12 = 0,20', formato: 'decimal ou %', armadilhas: [{ valor: 0.0096, explicacao: 'Você multiplicou 0,08 × 0,12. Um carro não é cinza e branco ao mesmo tempo: "ou" de exclusivos é soma.' }] } },
      ],
      dicas: ['Um carro pode ser cinza e branco ao mesmo tempo? Se não, os eventos são mutuamente exclusivos.', '"Nenhuma dessas" é o contrário de "uma dessas": use o item (a).'],
      solucao: t`**a)** As cores são mutuamente exclusivas, então as probabilidades se somam:
$$P = 0{,}08 + 0{,}12 + 0{,}13 + 0{,}20 = 0{,}53$$

**b)** "Nenhuma dessas" é o complementar de (a): $Q = 1 - 0{,}53 = 0{,}47$.

**c)** $P(\text{cinza ou branco}) = 0{,}08 + 0{,}12 = 0{,}20$.

**Interpretação.** 47% dos carros têm alguma outra cor (vermelho, azul...), que o enunciado não lista.`,
      metodo: 'Mutuamente exclusivos (soma) e complementar',
    },
    {
      id: 't6-cartas-com-reposicao',
      titulo: 'Duas cartas, com reposição',
      nivel: 'basico',
      fonte: 'Exercícios de Probabilidades, questão 4',
      enunciado: t`Um baralho comum tem 52 cartas em 4 naipes (ouros, paus, espadas e copas), com 13 cartas por naipe: ás, os números 2 a 10 e as figuras valete, dama e rei. Duas cartas são retiradas **com reposição** (a primeira volta ao baralho antes da segunda). Determine a probabilidade de se retirar:`,
      itens: [
        { rotulo: 'a) Duas figuras de ouros', resposta: { tipo: 'numero', valor: 9 / 2704, tolerancia: 0.00005, exibir: t`$\frac{3}{52} \cdot \frac{3}{52} \approx 0{,}00333$`, armadilhas: [{ valor: 6 / 2652, explicacao: COMO_SE_SEM_REPOSICAO }, { valor: 144 / 2704, explicacao: 'Você usou as 12 figuras do baralho. O item pede figuras **de ouros**: valete, dama e rei de ouros, 3 cartas.' }] } },
        { rotulo: 'b) Dois ases', resposta: { tipo: 'numero', valor: 1 / 169, tolerancia: 0.00005, exibir: t`$\frac{4}{52} \cdot \frac{4}{52} = \frac{1}{169} \approx 0{,}00592$`, armadilhas: [{ valor: 12 / 2652, explicacao: COMO_SE_SEM_REPOSICAO }] } },
        { rotulo: 'c) Uma de ouros e depois uma de paus (nessa ordem)', resposta: { tipo: 'numero', valor: 0.0625, tolerancia: 0.0003, exibir: t`$\frac{13}{52} \cdot \frac{13}{52} = \frac{1}{16} = 0{,}0625$`, armadilhas: [{ valor: 0.5, explicacao: 'Você somou 1/4 + 1/4. Ouros na 1ª **e** paus na 2ª: é um "e" entre retiradas independentes, multiplique.' }] } },
        { rotulo: 'd) Uma de ouros e uma de paus, em qualquer ordem', resposta: { tipo: 'numero', valor: 0.125, tolerancia: 0.0006, exibir: t`$2 \cdot \frac{1}{16} = \frac{1}{8} = 0{,}125$`, armadilhas: [{ valor: 0.0625, explicacao: SO_UMA_ORDEM }] } },
        { rotulo: 'e) Dois números (cartas de 2 a 10)', resposta: { tipo: 'numero', valor: (36 / 52) ** 2, tolerancia: 0.0015, exibir: t`$\frac{36}{52} \cdot \frac{36}{52} \approx 0{,}4793$`, armadilhas: [{ valor: (40 / 52) ** 2, explicacao: 'Você contou o ás como número. O enunciado separa: ás, números de 2 a 10 (9 por naipe, 36 no total) e figuras.' }] } },
        { rotulo: 'f) Uma figura e um número, em qualquer ordem', resposta: { tipo: 'numero', valor: 2 * 12 / 52 * 36 / 52, tolerancia: 0.002, exibir: t`$2 \cdot \frac{12}{52} \cdot \frac{36}{52} \approx 0{,}3195$`, armadilhas: [{ valor: 12 / 52 * 36 / 52, explicacao: SO_UMA_ORDEM }] } },
      ],
      dicas: [
        'Conte cada tipo no baralho: figuras de ouros = 3; ases = 4; ouros = 13; números (2 a 10) = 9 × 4 = 36; figuras = 3 × 4 = 12.',
        'Com reposição, a segunda retirada é idêntica à primeira: as retiradas são independentes, então multiplique.',
        'Quando a ordem não é dada, some as duas ordens possíveis (ou multiplique por 2, se tiverem a mesma chance).',
      ],
      solucao: t`**Contagem no baralho.** Figuras de ouros: 3. Ases: 4. Ouros: 13. Paus: 13. Números de 2 a 10: $9 \times 4 = 36$. Figuras: $3 \times 4 = 12$.

**Por que multiplicar.** Com reposição, a carta volta: a segunda retirada não depende da primeira. Retiradas independentes: $P(A \text{ e } B) = P(A) \times P(B)$.

| Item | Conta | $P$ |
|---|---|---|
| a) 2 figuras de ouros | $\frac{3}{52} \cdot \frac{3}{52}$ | 0,00333 |
| b) 2 ases | $\frac{4}{52} \cdot \frac{4}{52}$ | 0,00592 |
| c) ouros, depois paus | $\frac{13}{52} \cdot \frac{13}{52}$ | 0,0625 |
| d) ouros e paus, qualquer ordem | $2 \cdot 0{,}0625$ | 0,125 |
| e) 2 números | $\frac{36}{52} \cdot \frac{36}{52}$ | 0,4793 |
| f) figura e número, qualquer ordem | $2 \cdot \frac{12}{52} \cdot \frac{36}{52}$ | 0,3195 |

**Sobre o enunciado original.** O item (a) da lista diz "duas caras de ouro": "caras" são as figuras (valete, dama e rei), como define o próprio enunciado. A questão 4 diz apenas "idem ao 3, com reposição", e a 3 pede "uma carta de ouro e uma de paus" e "uma figura e um número" sem dizer a ordem. Aqui os dois casos estão separados. Na questão original, o item (c) diz "outro" onde deveria ser "ouro".`,
      metodo: 'Produto de eventos independentes',
    },
    {
      id: 't6-cartas-sem-reposicao',
      titulo: 'Duas cartas, sem reposição',
      nivel: 'intermediario',
      fonte: 'Exercícios de Probabilidades, questão 3',
      enunciado: t`Com o mesmo baralho de 52 cartas (13 por naipe: ás, números de 2 a 10, valete, dama e rei), duas cartas são retiradas consecutivamente e **sem reposição**. Determine a probabilidade de se retirar:`,
      itens: [
        { rotulo: 'a) Duas figuras de ouros', resposta: { tipo: 'numero', valor: 6 / 2652, tolerancia: 0.00004, exibir: t`$\frac{3}{52} \cdot \frac{2}{51} \approx 0{,}00226$`, armadilhas: [{ valor: 9 / 2704, explicacao: COMO_SE_COM_REPOSICAO }] } },
        { rotulo: 'b) Dois ases', resposta: { tipo: 'numero', valor: 12 / 2652, tolerancia: 0.00004, exibir: t`$\frac{4}{52} \cdot \frac{3}{51} \approx 0{,}00452$`, armadilhas: [{ valor: 1 / 169, explicacao: COMO_SE_COM_REPOSICAO }] } },
        { rotulo: 'c) Uma de ouros e depois uma de paus (nessa ordem)', resposta: { tipo: 'numero', valor: 169 / 2652, tolerancia: 0.0005, exibir: t`$\frac{13}{52} \cdot \frac{13}{51} \approx 0{,}0637$`, armadilhas: [{ valor: 0.0625, explicacao: COMO_SE_COM_REPOSICAO + ' Atenção: tirar uma de ouros não muda o número de **paus** (continuam 13), mas muda o total de cartas (51).' }, { valor: 13 / 52 * 12 / 51, explicacao: 'Você tirou uma carta de paus no denominador do naipe. A carta que saiu é de ouros: os paus continuam 13; só o total cai para 51.' }] } },
        { rotulo: 'd) Uma de ouros e uma de paus, em qualquer ordem', resposta: { tipo: 'numero', valor: 2 * 169 / 2652, tolerancia: 0.0008, exibir: t`$2 \cdot \frac{13}{52} \cdot \frac{13}{51} \approx 0{,}1275$`, armadilhas: [{ valor: 169 / 2652, explicacao: SO_UMA_ORDEM }, { valor: 0.125, explicacao: COMO_SE_COM_REPOSICAO }] } },
        { rotulo: 'e) Dois números (cartas de 2 a 10)', resposta: { tipo: 'numero', valor: 36 / 52 * 35 / 51, tolerancia: 0.0015, exibir: t`$\frac{36}{52} \cdot \frac{35}{51} \approx 0{,}4751$`, armadilhas: [{ valor: (36 / 52) ** 2, explicacao: COMO_SE_COM_REPOSICAO }] } },
        { rotulo: 'f) Uma figura e um número, em qualquer ordem', resposta: { tipo: 'numero', valor: 2 * 12 / 52 * 36 / 51, tolerancia: 0.002, exibir: t`$2 \cdot \frac{12}{52} \cdot \frac{36}{51} \approx 0{,}3258$`, armadilhas: [{ valor: 12 / 52 * 36 / 51, explicacao: SO_UMA_ORDEM }, { valor: 2 * 12 / 52 * 36 / 52, explicacao: COMO_SE_COM_REPOSICAO }] } },
      ],
      dicas: [
        'Na segunda retirada, o total é sempre 51. O número de cartas do tipo desejado só diminui se a primeira carta for do mesmo tipo.',
        t`Dois ases: $\frac{4}{52}$ na primeira; na segunda, sobram 3 ases em 51 cartas.`,
        t`Confira por combinação: dois ases $= \frac{C_{4,2}}{C_{52,2}} = \frac{6}{1326}$. Deve dar o mesmo que o produto.`,
      ],
      solucao: t`**Regra.** Sem reposição, use o produto com a probabilidade **atualizada**: $P(A \text{ e } B) = P(A) \times P(B \text{ dado } A)$.

| Item | Conta | $P$ | Com reposição |
|---|---|---|---|
| a) 2 figuras de ouros | $\frac{3}{52} \cdot \frac{2}{51}$ | 0,00226 | 0,00333 |
| b) 2 ases | $\frac{4}{52} \cdot \frac{3}{51}$ | 0,00452 | 0,00592 |
| c) ouros, depois paus | $\frac{13}{52} \cdot \frac{13}{51}$ | 0,0637 | 0,0625 |
| d) ouros e paus, qualquer ordem | $2 \cdot \frac{13}{52} \cdot \frac{13}{51}$ | 0,1275 | 0,125 |
| e) 2 números | $\frac{36}{52} \cdot \frac{35}{51}$ | 0,4751 | 0,4793 |
| f) figura e número, qualquer ordem | $2 \cdot \frac{12}{52} \cdot \frac{36}{51}$ | 0,3258 | 0,3195 |

**Repare.** Quando as duas cartas são do **mesmo** tipo (a, b, e), sem reposição dá **menos**: a primeira carta "gasta" uma do tipo. Quando são de tipos **diferentes** (c, d, f), dá um pouco **mais**: o tipo da segunda carta não perdeu ninguém, e o total caiu para 51.

**Outro caminho (combinação).** Para (d): grupos de 2 cartas, $C_{52,2} = 1326$; grupos com uma de ouros e uma de paus, $13 \times 13 = 169$; $\frac{169}{1326} \approx 0{,}1275$. Sem considerar ordem, a combinação já conta as duas ordens.`,
      metodo: 'Produto com probabilidade atualizada (sem reposição)',
    },
    {
      id: 't6-uniao-condicional',
      titulo: 'Dois aplicativos',
      nivel: 'avancado',
      fonte: 'No estilo da questão 35 da lista',
      enunciado: t`Numa pesquisa, 50% dos entrevistados usam o aplicativo X, 30% usam o Y e 15% usam os dois. Um entrevistado é sorteado.`,
      itens: [
        { rotulo: 'a) Probabilidade de usar X ou Y', resposta: { tipo: 'numero', valor: 0.65, tolerancia: 0.002, exibir: '0,5 + 0,3 − 0,15 = 0,65', formato: 'decimal ou %', armadilhas: [{ valor: 0.8, explicacao: 'Você somou sem descontar quem usa os dois. Essas pessoas foram contadas em X e em Y: subtraia P(X e Y) uma vez.' }] } },
        { rotulo: 'b) Probabilidade de usar X, sabendo que usa Y', resposta: { tipo: 'numero', valor: 0.5, tolerancia: 0.002, exibir: t`$\frac{0{,}15}{0{,}3} = 0{,}5$`, formato: 'decimal ou %', armadilhas: [{ valor: 0.3, explicacao: t`Você dividiu por $P(X)$: isso é $P(Y \mid X)$. "Sabendo que usa Y" restringe o grupo a quem usa Y: divida por $P(Y) = 0{,}3$.` }, { valor: 0.15, explicacao: 'Essa é a probabilidade de usar os dois entre **todos** os entrevistados. A pergunta é só entre quem usa Y.' }] } },
        {
          rotulo: 'c) Os eventos "usa X" e "usa Y" são:',
          resposta: {
            tipo: 'opcao',
            opcoes: ['Mutuamente exclusivos', 'Independentes', 'Complementares', 'Dependentes, mas não exclusivos'],
            correta: 1,
            porQueNao: {
              0: 'Exclusivos não acontecem juntos. Aqui 15% usam os dois.',
              2: 'Complementares somariam 1 e não teriam interseção. 0,5 + 0,3 = 0,8 e há interseção.',
              3: t`Teste: $P(X) \times P(Y) = 0{,}5 \times 0{,}3 = 0{,}15$, que é exatamente $P(X \text{ e } Y)$. Então são independentes.`,
            },
          },
        },
        { rotulo: 'd) Probabilidade de não usar nenhum dos dois', resposta: { tipo: 'numero', valor: 0.35, tolerancia: 0.002, exibir: '1 − 0,65 = 0,35', formato: 'decimal ou %', armadilhas: [{ valor: 0.2, explicacao: 'Você usou 1 − 0,8, a união sem descontar a interseção. Corrija o item (a) primeiro.' }] } },
      ],
      dicas: [
        'X e Y podem acontecer juntos (15% usam os dois): a soma simples conta essas pessoas duas vezes.',
        t`Condicional: $P(X \mid Y) = \frac{P(X \text{ e } Y)}{P(Y)}$. O denominador é o evento que você **já sabe** que aconteceu.`,
        t`Independência: compare $P(X \text{ e } Y)$ com $P(X) \times P(Y)$, ou compare $P(X \mid Y)$ com $P(X)$.`,
      ],
      solucao: t`**a)** Regra geral da união: $P(X \text{ ou } Y) = 0{,}5 + 0{,}3 - 0{,}15 = 0{,}65$.

**b)** $P(X \mid Y) = \dfrac{0{,}15}{0{,}3} = 0{,}5$.

**c)** $P(X) \times P(Y) = 0{,}5 \times 0{,}3 = 0{,}15 = P(X \text{ e } Y)$: **independentes**. Pela condicional: $P(X \mid Y) = 0{,}5 = P(X)$. Saber que a pessoa usa Y não muda a chance de ela usar X.

**d)** "Nenhum dos dois" é o complementar de "X ou Y": $1 - 0{,}65 = 0{,}35$.

**Compare com a questão 35 da lista.** Lá, $P(X) = 0{,}6$, $P(Y) = 0{,}4$ e $P(X \text{ e } Y) = 0{,}2$. Como $0{,}6 \times 0{,}4 = 0{,}24 \neq 0{,}2$, aqueles eventos **não** são independentes. O método é o mesmo; a conclusão depende dos números.

**Material.** A união geral e a condicional não estão nos slides, mas são cobradas nas questões 27, 35 e 37 da lista.`,
      metodo: 'União geral, condicional e teste de independência',
    },
    {
      id: 't6-moeda-viciada',
      titulo: 'Moeda viciada, três lançamentos',
      nivel: 'avancado',
      enunciado: t`Uma moeda viciada dá cara com probabilidade $0{,}6$. Ela é lançada 3 vezes (os lançamentos são independentes). Calcule a probabilidade de sair:`,
      itens: [
        { rotulo: 'a) Pelo menos uma cara', resposta: { tipo: 'numero', valor: 0.936, tolerancia: 0.002, exibir: t`$1 - 0{,}4^3 = 0{,}936$`, armadilhas: [{ valor: 0.216, explicacao: t`$0{,}6^3$ é a chance de **três** caras. "Pelo menos uma" é o contrário de "nenhuma": $1 - 0{,}4^3$.` }, { valor: 0.784, explicacao: t`Você fez $1 - 0{,}6^3$, o contrário de "três caras". O contrário de "pelo menos uma cara" é "nenhuma cara" (três coroas).` }] } },
        { rotulo: 'b) Exatamente uma cara', resposta: { tipo: 'numero', valor: 0.288, tolerancia: 0.002, exibir: t`$3 \times 0{,}6 \times 0{,}4^2 = 0{,}288$`, armadilhas: [{ valor: 0.096, explicacao: 'Esse é o valor de uma sequência só, por exemplo CKK. A cara pode estar em 3 posições (CKK, KCK, KKC): multiplique por 3.' }] } },
        { rotulo: 'c) Exatamente duas caras', resposta: { tipo: 'numero', valor: 0.432, tolerancia: 0.002, exibir: t`$3 \times 0{,}6^2 \times 0{,}4 = 0{,}432$`, armadilhas: [{ valor: 0.144, explicacao: 'Esse é o valor de uma sequência só (CCK). A coroa pode estar em 3 posições: multiplique por 3.' }] } },
      ],
      dicas: [
        'Escreva C para cara e K para coroa. Uma sequência como CKK tem probabilidade 0,6 × 0,4 × 0,4 (independentes: multiplica).',
        'Para "exatamente uma cara", liste as sequências: quantas são? Todas têm a mesma probabilidade?',
        'Para "pelo menos uma", use o complementar.',
      ],
      solucao: t`**a)** Complementar de "nenhuma cara" (KKK): $1 - 0{,}4 \times 0{,}4 \times 0{,}4 = 1 - 0{,}064 = 0{,}936$.

**b)** Sequências com uma cara: CKK, KCK, KKC. Cada uma vale $0{,}6 \times 0{,}4 \times 0{,}4 = 0{,}096$. São mutuamente exclusivas, então somam: $3 \times 0{,}096 = 0{,}288$.

**c)** Sequências com duas caras: CCK, CKC, KCC, cada uma $0{,}6^2 \times 0{,}4 = 0{,}144$. Total: $3 \times 0{,}144 = 0{,}432$.

**Conferência.** $P(0) + P(1) + P(2) + P(3) = 0{,}064 + 0{,}288 + 0{,}432 + 0{,}216 = 1$.

**Ponte para o Tópico 8.** Esse "número de posições × produto" é exatamente a fórmula binomial: $P(X = 1) = \frac{3!}{2!\,1!} \cdot 0{,}6^1 \cdot 0{,}4^2$.`,
      metodo: 'Independentes, exclusivos e complementar juntos',
    },
  ],
}

export const termos06: Termo[] = [
  { termo: 'Eventos complementares', definicao: t`A e "não A": um ou outro sempre ocorre, nunca os dois. $P + Q = 1$.`, dia: 6 },
  { termo: 'Eventos mutuamente exclusivos', definicao: t`Não podem ocorrer juntos. $P(A \text{ ou } B) = P(A) + P(B)$.`, dia: 6 },
  { termo: 'Eventos independentes', definicao: t`A ocorrência de um não altera a probabilidade do outro. $P(A \text{ e } B) = P(A) \times P(B)$.`, dia: 6 },
  { termo: 'Com / sem reposição', definicao: 'Com reposição, o item retirado volta e as retiradas são independentes. Sem reposição, o que sobrou muda e a segunda probabilidade deve ser atualizada.', dia: 6 },
  { termo: 'Probabilidade condicional', definicao: t`$P(A \mid B) = \frac{P(A \text{ e } B)}{P(B)}$: a chance de A sabendo que B ocorreu. Não está nos slides, mas é cobrada na lista.`, dia: 6 },
  { termo: 'União (regra geral)', definicao: t`$P(A \text{ ou } B) = P(A) + P(B) - P(A \text{ e } B)$. Vira a soma simples quando A e B são exclusivos.`, dia: 6 },
]
