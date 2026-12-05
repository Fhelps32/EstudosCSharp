import type { Dia, Termo } from '../../../tipos.ts'
import licao from '../licoes/topico-04.md?raw'

const t = String.raw

const SO_UM_DADO = 'Esse é o resultado para **um** dado só. São dois lançamentos: o espaço amostral tem 36 pares, e os dois precisam cumprir a condição.'

export const topico04: Dia = {
  numero: 4,
  titulo: 'Probabilidade: espaço amostral e eventos',
  resumo: 'Experimento aleatório, espaço amostral, tipos de evento e a definição clássica P(A) = n(A)/n(S).',
  assunto: 'Probabilidade',
  prioridade: 'fundamental',
  intro: [
    'Toda a segunda metade do bimestre (regras de probabilidade, distribuições, binomial) se apoia numa ideia só: contar os resultados favoráveis e dividir pelos possíveis, desde que todos sejam igualmente prováveis.',
    'O erro mais comum não é na conta, é na descrição do espaço amostral: contar somas em vez de pares, esquecer que (1, 2) e (2, 1) são resultados diferentes. Este tópico treina exatamente isso, com os exercícios do professor.',
  ],
  estudar: [
    'Experimento aleatório e espaço amostral S',
    'Evento, evento elementar, certo e impossível',
    'P(A) = n(A)/n(S) e a condição de equiprobabilidade',
    '0 ≤ P(A) ≤ 1, P(S) = 1 e P(∅) = 0',
    'Os 36 pares ordenados do lançamento de dois dados',
    'Fração, decimal e porcentagem como formas da mesma resposta',
  ],
  roteiro: [
    { tempo: '0h00 – 0h30', atividade: 'Ler a lição. Desenhar a tabela 6 × 6 dos dois dados no papel.' },
    { tempo: '0h30 – 0h45', atividade: 'Brincar com a visualização dos dois dados: marque eventos e confira as contagens.' },
    { tempo: '0h45 – 1h45', atividade: 'Teste rápido e exercícios 1 e 2 da lista de Exercícios de Probabilidades.' },
  ],
  licao,
  aulas: [],
  leituras: [],
  material: [
    { fonte: 'Aula 8 · Probabilidade (PDF)', trecho: 'páginas 1 a 13', sobre: 'Experimento aleatório, espaço amostral, eventos e a definição de probabilidade, com exemplos de dados.' },
    { fonte: 'Aula 8 · Contagem (PPTX)', trecho: 'slide 4', sobre: 'Os 36 pares de dois dados e os eventos qualquer, certo, elementar e impossível.' },
    { fonte: 'Exercícios de Probabilidades (DOCX)', trecho: 'questões 1 e 2', sobre: 'Um dado lançado duas vezes e dois dados lançados juntos: resolvidas nos exercícios abaixo.' },
    { fonte: 'Lista do 2º bimestre · Parte 1', trecho: 'questões 2, 6, 10 e 14', sobre: 'Probabilidade clássica direta (dado, urna, baralho, complementar).' },
  ],
  quiz: [
    {
      pergunta: 'Um dado honesto é lançado. Qual a probabilidade de sair um número par? (lista, questão 2)',
      opcoes: ['1/6', '1/3', '1/2', '2/3'],
      correta: 2,
      explicacao: t`$A = \{2, 4, 6\}$, $n(A) = 3$, $n(S) = 6$. $P = \frac{3}{6} = \frac{1}{2}$.`,
    },
    {
      pergunta: 'Uma urna tem 3 bolas vermelhas e 7 azuis. Tirando uma ao acaso, qual a probabilidade de ser vermelha? (lista, questão 6)',
      opcoes: ['3/7', '3/10', '7/10', '1/3'],
      correta: 1,
      explicacao: t`São 10 bolas ao todo: $P = \frac{3}{10}$. O erro comum é dividir vermelhas por azuis ($\frac{3}{7}$), mas o denominador é o **total**.`,
    },
    {
      pergunta: 'De um baralho de 52 cartas, qual a probabilidade de tirar uma carta de copas? (lista, questão 10)',
      opcoes: ['1/52', '1/13', '1/4', '1/2'],
      correta: 2,
      explicacao: t`Cada um dos 4 naipes tem 13 cartas: $P = \frac{13}{52} = \frac{1}{4}$.`,
    },
    {
      pergunta: 'No lançamento de dois dados, "a soma ser 13" é um evento:',
      opcoes: ['Certo', 'Elementar', 'Impossível', 'Complementar'],
      correta: 2,
      explicacao: 'A soma máxima é 12. Nenhum resultado de S está no evento: é o conjunto vazio, evento impossível, com probabilidade 0.',
    },
    {
      pergunta: t`Uma moeda viciada tem 2 faces. Por que não dá para dizer que $P(\text{cara}) = \frac{1}{2}$?`,
      opcoes: [
        'Porque uma moeda tem 3 resultados contando a borda',
        'Porque $P = n(A)/n(S)$ só vale quando os resultados são igualmente prováveis',
        'Porque a probabilidade de uma moeda sempre é 0,6',
        'Dá para dizer, sim: são 2 resultados e 1 é cara',
      ],
      correta: 1,
      explicacao: 'A definição clássica exige equiprobabilidade. Numa moeda viciada, cara e coroa não têm a mesma chance, então contar resultados não basta.',
    },
  ],
  tarefas: [],
  exercicios: [
    {
      id: 't4-dado-duas-vezes',
      titulo: 'Um dado lançado duas vezes',
      nivel: 'basico',
      fonte: 'Exercícios de Probabilidades, questão 1',
      enunciado: 'Um dado é lançado duas vezes. Determine a probabilidade de:',
      itens: [
        {
          rotulo: 'a) Saírem dois números pares',
          resposta: { tipo: 'numero', valor: 0.25, exibir: t`$\frac{9}{36} = \frac{1}{4} = 0{,}25$`, formato: 'fração, decimal ou %', armadilhas: [{ valor: 0.5, explicacao: SO_UM_DADO }] },
        },
        {
          rotulo: 'b) Saírem dois números menores que 3',
          resposta: {
            tipo: 'numero',
            valor: 1 / 9,
            exibir: t`$\frac{4}{36} = \frac{1}{9} \approx 0{,}111$`,
            formato: 'fração, decimal ou %',
            armadilhas: [
              { valor: 1 / 3, explicacao: SO_UM_DADO },
              { valor: 0.25, explicacao: t`Você incluiu o 3. "Menor que 3" é $\{1, 2\}$: 2 opções por dado, $2 \times 2 = 4$ pares.` },
            ],
          },
        },
        {
          rotulo: 'c) Saírem dois números maiores ou iguais a 3',
          resposta: {
            tipo: 'numero',
            valor: 4 / 9,
            exibir: t`$\frac{16}{36} = \frac{4}{9} \approx 0{,}444$`,
            formato: 'fração, decimal ou %',
            armadilhas: [
              { valor: 2 / 3, explicacao: SO_UM_DADO },
              { valor: 0.25, explicacao: t`Você excluiu o 3. "Maior ou igual a 3" é $\{3, 4, 5, 6\}$: 4 opções por dado.` },
              { valor: 8 / 9, explicacao: t`Você fez $1 - \frac{4}{36}$, o complementar de "dois menores que 3". Mas o contrário de "os dois são menores que 3" é "**pelo menos um** é maior ou igual a 3", não "os dois".` },
            ],
          },
        },
      ],
      dicas: [
        t`O espaço amostral tem $6 \times 6 = 36$ pares ordenados (1º lançamento, 2º lançamento).`,
        'Conte as opções de cada lançamento e multiplique. Pares: 3 opções no 1º e 3 no 2º.',
        'Menores que 3: {1, 2}. Maiores ou iguais a 3: {3, 4, 5, 6}.',
      ],
      solucao: t`$n(S) = 6 \times 6 = 36$ pares ordenados, todos igualmente prováveis.

**a)** Pares no 1º: $\{2, 4, 6\}$ (3 opções); no 2º, também 3. $n(A) = 3 \times 3 = 9$. $P = \frac{9}{36} = \frac{1}{4}$.

**b)** Menores que 3: $\{1, 2\}$, 2 opções em cada. $n(B) = 2 \times 2 = 4$. $P = \frac{4}{36} = \frac{1}{9}$.

**c)** Maiores ou iguais a 3: $\{3, 4, 5, 6\}$, 4 opções em cada. $n(C) = 4 \times 4 = 16$. $P = \frac{16}{36} = \frac{4}{9}$.

**Outro caminho.** Cada lançamento é independente do outro (tópico 6): em (a), $\frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$; em (c), $\frac{4}{6} \times \frac{4}{6} = \frac{4}{9}$.

**Atenção.** (b) e (c) **não** são complementares: os pares $(1, 5)$ ou $(4, 2)$ não estão em nenhum dos dois. Por isso $\frac{1}{9} + \frac{4}{9} \neq 1$.`,
      metodo: 'Probabilidade clássica com pares ordenados',
    },
    {
      id: 't4-dois-dados',
      titulo: 'Dois dados lançados juntos',
      nivel: 'intermediario',
      fonte: 'Exercícios de Probabilidades, questão 2',
      enunciado: 'Dois dados são lançados simultaneamente. Determine a probabilidade de:',
      itens: [
        {
          rotulo: 'a) Saírem dois números iguais',
          resposta: { tipo: 'numero', valor: 1 / 6, exibir: t`$\frac{6}{36} = \frac{1}{6} \approx 0{,}167$`, formato: 'fração, decimal ou %', armadilhas: [{ valor: 1 / 36, explicacao: 'Você contou só um par de iguais. São seis: (1,1), (2,2), ..., (6,6).' }] },
        },
        {
          rotulo: 'b) A soma ser 5',
          resposta: {
            tipo: 'numero',
            valor: 1 / 9,
            exibir: t`$\frac{4}{36} = \frac{1}{9} \approx 0{,}111$`,
            formato: 'fração, decimal ou %',
            armadilhas: [
              { valor: 1 / 11, explicacao: 'Você considerou as 11 somas possíveis (2 a 12) como igualmente prováveis. Não são: o espaço equiprovável é o dos 36 pares.' },
              { valor: 1 / 18, explicacao: 'Você contou (1,4) e (2,3), mas esqueceu (4,1) e (3,2). Os dados são distintos: cada ordem é um resultado.' },
            ],
          },
        },
        {
          rotulo: 'c) A soma ser maior que 10',
          resposta: {
            tipo: 'numero',
            valor: 1 / 12,
            exibir: t`$\frac{3}{36} = \frac{1}{12} \approx 0{,}083$`,
            formato: 'fração, decimal ou %',
            armadilhas: [
              { valor: 1 / 6, explicacao: 'Você incluiu a soma 10. "Maior que 10" é só 11 e 12.' },
              { valor: 1 / 18, explicacao: 'Você contou a soma 11 uma vez só, ou esqueceu a soma 12. São (5,6), (6,5) e (6,6).' },
            ],
          },
        },
        {
          rotulo: 'd) A soma ser um número primo',
          resposta: {
            tipo: 'numero',
            valor: 5 / 12,
            exibir: t`$\frac{15}{36} = \frac{5}{12} \approx 0{,}417$`,
            formato: 'fração, decimal ou %',
            armadilhas: [{ valor: 14 / 36, explicacao: 'Você esqueceu a soma 2, que é primo (o único primo par): o par (1,1).' }],
          },
        },
      ],
      dicas: [
        'Use a tabela 6 × 6 das somas (na lição ou na visualização) e conte casas.',
        'Somas primas possíveis: 2, 3, 5, 7 e 11.',
        'Quantos pares dão cada soma: 2 → 1, 3 → 2, 5 → 4, 7 → 6, 11 → 2.',
      ],
      solucao: t`$n(S) = 36$.

**a)** Iguais: (1,1), (2,2), (3,3), (4,4), (5,5), (6,6). $P = \frac{6}{36} = \frac{1}{6}$.

**b)** Soma 5: (1,4), (2,3), (3,2), (4,1). $P = \frac{4}{36} = \frac{1}{9}$.

**c)** Soma maior que 10 (11 ou 12): (5,6), (6,5), (6,6). $P = \frac{3}{36} = \frac{1}{12}$.

**d)** Somas primas:

| Soma | Pares | Quantos |
|---|---|---|
| 2 | (1,1) | 1 |
| 3 | (1,2), (2,1) | 2 |
| 5 | (1,4), (2,3), (3,2), (4,1) | 4 |
| 7 | (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) | 6 |
| 11 | (5,6), (6,5) | 2 |

Total: $15$. $P = \frac{15}{36} = \frac{5}{12}$.

**Por que somar as linhas da tabela?** Somas diferentes nunca acontecem ao mesmo tempo (eventos mutuamente exclusivos, tópico 6).`,
      metodo: 'Probabilidade clássica com o espaço dos 36 pares',
    },
    {
      id: 't4-tres-moedas',
      titulo: 'Três moedas e um raciocínio errado',
      nivel: 'avancado',
      enunciado: t`Três moedas honestas são lançadas.

a) Qual a probabilidade de saírem exatamente 2 caras?

b) Qual a probabilidade de sair pelo menos 1 cara?

c) Um colega argumenta: "o número de caras pode ser 0, 1, 2 ou 3. São 4 resultados, então $P(\text{2 caras}) = \frac{1}{4}$". Onde está o erro?`,
      itens: [
        {
          rotulo: 'a) Exatamente 2 caras',
          resposta: { tipo: 'numero', valor: 3 / 8, exibir: t`$\frac{3}{8} = 0{,}375$`, formato: 'fração, decimal ou %', armadilhas: [{ valor: 0.25, explicacao: 'Esse é o raciocínio do colega do item (c). Liste as 8 sequências e conte.' }, { valor: 1 / 8, explicacao: 'Você contou uma única sequência com 2 caras. São três: (C,C,K), (C,K,C) e (K,C,C).' }] },
        },
        {
          rotulo: 'b) Pelo menos 1 cara',
          resposta: { tipo: 'numero', valor: 7 / 8, exibir: t`$1 - \frac{1}{8} = \frac{7}{8} = 0{,}875$`, formato: 'fração, decimal ou %', armadilhas: [{ valor: 0.75, explicacao: 'Você usou os 4 "números de caras" como equiprováveis. O complementar certo é "nenhuma cara" = só (K,K,K), 1 de 8.' }] },
        },
        {
          rotulo: 'c) O erro do colega',
          resposta: {
            tipo: 'opcao',
            opcoes: [
              'Não há erro: são mesmo 4 resultados',
              'Os valores 0, 1, 2, 3 não são igualmente prováveis; o espaço equiprovável é o das 8 sequências',
              'O certo seriam 6 resultados, contando a ordem das moedas',
              'O erro é que moedas não são independentes',
            ],
            correta: 1,
            porQueNao: {
              0: t`A fórmula $\frac{n(A)}{n(S)}$ exige resultados igualmente prováveis. "0 caras" só acontece de 1 jeito; "2 caras", de 3 jeitos.`,
              2: t`Com ordem, são $2 \times 2 \times 2 = 8$ sequências, não 6.`,
              3: 'Os lançamentos de moedas são independentes; o problema é outro: a forma de descrever o espaço amostral.',
            },
          },
        },
      ],
      dicas: [
        t`Cada moeda tem 2 resultados: são $2 \times 2 \times 2 = 8$ sequências como (C, K, C).`,
        'Liste as 8 sequências e conte as que têm exatamente 2 caras.',
        'Para "pelo menos uma", conte o contrário: nenhuma cara.',
      ],
      solucao: t`**Espaço amostral.** 8 sequências igualmente prováveis: CCC, CCK, CKC, KCC, CKK, KCK, KKC, KKK.

**a)** Exatamente 2 caras: CCK, CKC, KCC. $P = \frac{3}{8}$.

**b)** O contrário de "pelo menos 1 cara" é "nenhuma cara": só KKK. $P = 1 - \frac{1}{8} = \frac{7}{8}$.

**c)** O número de caras é uma **variável** que resume as sequências, e seus valores não são igualmente prováveis: 0 e 3 caras acontecem de 1 jeito cada; 1 e 2 caras, de 3 jeitos cada. A distribuição é $\frac{1}{8}, \frac{3}{8}, \frac{3}{8}, \frac{1}{8}$. Essa é exatamente a ideia que leva à distribuição binomial (tópicos 7 e 8): com 4 moedas, a Aula 9 obtém $\frac{1}{16}, \frac{4}{16}, \frac{6}{16}, \frac{4}{16}, \frac{1}{16}$.`,
      metodo: 'Espaço amostral equiprovável e complementar',
    },
  ],
}

export const termos04: Termo[] = [
  { termo: 'Experimento aleatório', definicao: 'Experimento que, repetido nas mesmas condições, pode dar resultados diferentes, sem que dê para prever qual.', dia: 4 },
  { termo: 'Espaço amostral (S)', definicao: 'O conjunto de todos os resultados possíveis de um experimento. Dois dados: 36 pares ordenados.', dia: 4 },
  { termo: 'Evento', definicao: 'Qualquer subconjunto do espaço amostral. Elementar (um resultado), certo (o próprio S) ou impossível (vazio).', dia: 4 },
  { termo: 'Probabilidade clássica', definicao: t`$P(A) = \frac{n(A)}{n(S)}$, válida quando todos os resultados de S são igualmente prováveis.`, dia: 4 },
  { termo: 'Equiprovável', definicao: 'Espaço amostral em que todos os resultados têm a mesma chance. Condição para usar casos favoráveis sobre casos possíveis.', dia: 4 },
]
