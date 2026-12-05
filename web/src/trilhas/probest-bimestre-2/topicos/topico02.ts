import type { Dia, Termo } from '../../../tipos.ts'
import licao from '../licoes/topico-02.md?raw'

const t = String.raw

const N_MENOS_1 = t`Você dividiu por $n - 1$ (variância amostral, como no Excel e em muitas calculadoras). O professor divide por $n$: refaça a última divisão.`

export const topico02: Dia = {
  numero: 2,
  titulo: 'Amplitude, variância, desvio padrão e CV',
  resumo: 'Medidas de dispersão em dados soltos: o quanto os valores se espalham em torno da média, em valor absoluto e relativo.',
  assunto: 'Medidas de dispersão',
  prioridade: 'fundamental',
  requisitos: [1],
  intro: [
    'Duas turmas com a mesma média podem ser completamente diferentes: numa, todos tiram perto de 5; na outra, metade tira 10 e metade tira 0. As medidas de dispersão medem essa diferença.',
    'É o assunto da Aula 7 e de várias questões da lista (1, 5, 9, 13, 17, 21, 25, 26, 30, 34, 36 da Parte 1 e as questões 1 e 3 da Parte 2). Saia daqui calculando variância sem medo e sabendo dizer, com o CV, qual conjunto é mais regular.',
  ],
  estudar: [
    'Amplitude total: AT = xmax − xmin, e por que ela é limitada',
    'Desvio de cada valor em relação à média e por que se eleva ao quadrado',
    'Variância dividindo por n (como o professor) e as duas formas da fórmula',
    'Desvio padrão como raiz da variância, na unidade dos dados',
    'Coeficiente de variação: dispersão relativa, em %',
    'Usar o CV para decidir qual processo é mais regular',
  ],
  roteiro: [
    { tempo: '0h00 – 0h40', atividade: 'Ler a lição até "Coeficiente de variação", calculando junto a variância do exemplo 40, 45, ..., 70.' },
    { tempo: '0h40 – 0h55', atividade: 'Rodar a visualização da variância passo a passo. Ler CV e os erros comuns.' },
    { tempo: '0h55 – 1h05', atividade: 'Teste rápido.' },
    { tempo: '1h05 – 2h00', atividade: 'Exercícios, incluindo as Tarefas 1a e 2 da Aula 7.' },
  ],
  licao,
  aulas: [],
  leituras: [],
  material: [
    { fonte: 'Aula 7 · Dispersão e Variabilidade (PPTX)', trecho: 'slides 6 a 9', sobre: 'As notas dos quatro irmãos e a amplitude total.' },
    { fonte: 'Aula 7 · Dispersão e Variabilidade (PPTX)', trecho: 'slides 11 e 12', sobre: 'Variância e desvio padrão de dados não agrupados (exemplo 40, 45, 48, 52, 54, 62, 70).' },
    { fonte: 'Aula 7 · Dispersão e Variabilidade (PPTX)', trecho: 'slide 16', sobre: 'Coeficiente de variação.' },
    { fonte: 'Aula 7 · Dispersão e Variabilidade (PPTX)', trecho: 'slide 17 (Tarefa)', sobre: 'Tarefa 1a (dados 1, 5, 2, 3, 3, 6) e Tarefa 2 (máquinas A e B): resolvidas nos exercícios abaixo.' },
    { fonte: 'Lista do 2º bimestre · Parte 2', trecho: 'questão 1', sobre: 'Desvio padrão a partir do CV e da média.' },
  ],
  quiz: [
    {
      pergunta: 'Os alunos A1 (10, 10, 0, 0) e A2 (5, 0, 10, 5) têm média 5 e amplitude 10. O que a variância mostra que a amplitude não mostra?',
      opcoes: [
        'Nada: se a amplitude é igual, a variância também é',
        'Que o A2 é mais regular: suas notas ficam, em geral, mais perto da média',
        'Que o A1 é mais regular, porque repete as notas',
        'Que os dois têm a mesma mediana',
      ],
      correta: 1,
      explicacao: t`A variância usa todos os valores: $s^2_{A1} = 25$ e $s^2_{A2} = 12{,}5$. A amplitude só olha os extremos (10 e 0), que são iguais nos dois.`,
    },
    {
      pergunta: t`Por que os desvios $(x_i - \bar{x})$ são elevados ao quadrado antes de somar?`,
      opcoes: [
        'Para o resultado ficar maior e mais fácil de ler',
        'Porque a soma dos desvios, sem elevar, é sempre zero',
        'Porque a variância precisa estar na mesma unidade dos dados',
        'Por convenção, sem motivo matemático',
      ],
      correta: 1,
      explicacao: 'Os desvios positivos e negativos se cancelam: a soma é sempre zero. Elevar ao quadrado deixa todos positivos (e pesa mais os desvios grandes).',
    },
    {
      pergunta: 'O desvio padrão de um conjunto de pesos (em kg) é medido em:',
      opcoes: ['kg²', 'kg', '%', 'Não tem unidade'],
      correta: 1,
      explicacao: 'A variância está em kg²; o desvio padrão, raiz da variância, volta para kg. O CV é que é em %.',
    },
    {
      pergunta: 'Turma X: média 60, desvio padrão 6. Turma Y: média 30, desvio padrão 4,5. Qual é relativamente mais dispersa?',
      opcoes: ['X, porque o desvio padrão é maior', 'Y, porque o CV é maior (15% contra 10%)', 'As duas são igualmente dispersas', 'Não dá para comparar médias diferentes'],
      correta: 1,
      explicacao: t`$CV_X = \frac{6}{60} \cdot 100 = 10\%$; $CV_Y = \frac{4{,}5}{30} \cdot 100 = 15\%$. Com médias diferentes, compara-se o CV, não o desvio padrão.`,
    },
    {
      pergunta: 'Se somarmos 10 a todos os valores de um conjunto, o que acontece com o desvio padrão?',
      opcoes: ['Aumenta 10', 'Fica igual', 'Multiplica por 10', 'Vira zero'],
      correta: 1,
      explicacao: 'Todos os valores e a média andam 10 juntos: os desvios não mudam, então a variância e o desvio padrão também não. (O CV muda, porque a média mudou.)',
    },
  ],
  tarefas: [],
  exercicios: [
    {
      id: 't2-tres-notas',
      titulo: 'Três notas',
      nivel: 'basico',
      enunciado: t`Um aluno tirou 6, 8 e 10. Calcule a amplitude total, a variância e o desvio padrão das notas (divida por $n$, como o professor).`,
      itens: [
        { rotulo: 'Amplitude total', resposta: { tipo: 'numero', valor: 4, tolerancia: 0, exibir: '$AT = 10 - 6 = 4$' } },
        {
          rotulo: 'Variância',
          resposta: {
            tipo: 'numero',
            valor: 2.6667,
            tolerancia: 0.01,
            exibir: t`$s^2 = \frac{4 + 0 + 4}{3} = \frac{8}{3} \approx 2{,}67$`,
            formato: 'decimal ou fração',
            armadilhas: [
              { valor: 4, explicacao: N_MENOS_1 },
              { valor: 0, explicacao: 'Você somou os desvios sem elevar ao quadrado: $-2 + 0 + 2 = 0$. Eleve cada desvio ao quadrado antes de somar.' },
            ],
          },
        },
        {
          rotulo: 'Desvio padrão',
          resposta: {
            tipo: 'numero',
            valor: 1.633,
            tolerancia: 0.01,
            exibir: t`$s = \sqrt{8/3} \approx 1{,}63$`,
            armadilhas: [
              { valor: 2, explicacao: N_MENOS_1 },
              { valor: 2.6667, explicacao: 'Esse é o valor da variância. O desvio padrão é a raiz quadrada dela.' },
            ],
          },
        },
      ],
      dicas: ['A média é 8. Os desvios são $-2$, $0$ e $2$.', t`Eleve cada desvio ao quadrado, some e divida por 3. Para o desvio padrão, tire a raiz.`],
      solucao: t`- $AT = x_{max} - x_{min} = 10 - 6 = 4$.
- $\bar{x} = \frac{6 + 8 + 10}{3} = 8$. Desvios: $-2, 0, 2$. Quadrados: $4, 0, 4$, soma $8$.
- $s^2 = \frac{8}{3} \approx 2{,}67$.
- $s = \sqrt{2{,}67} \approx 1{,}63$.

**Interpretação.** As notas ficam, tipicamente, a 1,6 ponto da média 8.`,
      metodo: 'Variância de dados não agrupados',
    },
    {
      id: 't2-tarefa-1a',
      titulo: 'Tarefa 1a da Aula 7',
      nivel: 'intermediario',
      fonte: 'Aula 7, slide 17, Tarefa 1a',
      enunciado: t`Calcule a amplitude total, a variância, o desvio padrão e o coeficiente de variação dos dados:

$$1,\ 5,\ 2,\ 3,\ 3,\ 6$$`,
      itens: [
        { rotulo: 'Amplitude total', resposta: { tipo: 'numero', valor: 5, tolerancia: 0, exibir: '$AT = 6 - 1 = 5$' } },
        {
          rotulo: 'Variância',
          resposta: {
            tipo: 'numero',
            valor: 2.8889,
            tolerancia: 0.02,
            exibir: t`$s^2 = \frac{84}{6} - \left(\frac{10}{3}\right)^2 = 14 - 11{,}11 \approx 2{,}89$`,
            armadilhas: [
              { valor: 3.4667, explicacao: N_MENOS_1 },
              { valor: 14, explicacao: t`Você calculou $\frac{\sum x_i^2}{n} = 14$ e esqueceu de subtrair $\bar{x}^2$.` },
            ],
          },
        },
        {
          rotulo: 'Desvio padrão',
          resposta: {
            tipo: 'numero',
            valor: 1.6997,
            tolerancia: 0.01,
            exibir: t`$s \approx 1{,}70$`,
            armadilhas: [{ valor: 1.8619, explicacao: N_MENOS_1 }],
          },
        },
        {
          rotulo: 'Coeficiente de variação (em %)',
          resposta: {
            tipo: 'numero',
            valor: 50.99,
            tolerancia: 0.3,
            exibir: t`$CV = \frac{1{,}70}{3{,}33} \times 100 \approx 51\%$`,
            formato: 'em %',
            armadilhas: [
              { valor: 55.86, explicacao: N_MENOS_1 },
              { valor: 0.51, explicacao: 'Faltou multiplicar por 100: o CV do professor é em porcentagem.' },
              { valor: 196.1, explicacao: t`Você inverteu a divisão: o CV é $\frac{s}{\bar{x}}$, desvio padrão sobre média.` },
            ],
          },
        },
      ],
      dicas: [
        t`$n = 6$ e $\sum x_i = 20$, então $\bar{x} = 3{,}33\ldots$ Guarde a fração $\frac{10}{3}$ para não perder precisão.`,
        t`Pela forma rápida: $\sum x_i^2 = 1 + 25 + 4 + 9 + 9 + 36 = 84$. Então $s^2 = \frac{84}{6} - \bar{x}^2$.`,
        t`$CV = \frac{s}{\bar{x}} \times 100$.`,
      ],
      solucao: t`**Amplitude.** $AT = 6 - 1 = 5$.

**Média.** $\bar{x} = \frac{1 + 5 + 2 + 3 + 3 + 6}{6} = \frac{20}{6} = \frac{10}{3} \approx 3{,}333$.

**Variância** (forma rápida). $\sum x_i^2 = 84$, então
$$s^2 = \frac{84}{6} - \left(\frac{10}{3}\right)^2 = 14 - \frac{100}{9} = \frac{26}{9} \approx 2{,}889$$

Conferindo pela definição: desvios $-2{,}33;\ 1{,}67;\ -1{,}33;\ -0{,}33;\ -0{,}33;\ 2{,}67$; quadrados somam $\frac{52}{3} \approx 17{,}33$; dividido por 6 dá $2{,}889$.

**Desvio padrão.** $s = \sqrt{2{,}889} \approx 1{,}700$.

**CV.** $CV = \frac{1{,}700}{3{,}333} \times 100 \approx 51{,}0\%$.

**Interpretação.** O desvio padrão é metade da média: um conjunto muito disperso em termos relativos.`,
      metodo: 'Dispersão de dados não agrupados',
    },
    {
      id: 't2-maquinas',
      titulo: 'Qual máquina descartar? (Tarefa 2 da Aula 7)',
      nivel: 'intermediario',
      fonte: 'Aula 7, slide 17, Tarefa 2',
      enunciado: t`Uma empresa possui duas máquinas com a produção semanal abaixo. Determine qual descartar com base no coeficiente de variação.

| Máquina | Produção semanal |
|---|---|
| A | 7, 12, 3, 7, 4, 10, 6 |
| B | 2, 10, 1, 5, 15, 7, 9 |`,
      itens: [
        {
          rotulo: 'CV da máquina A (em %)',
          resposta: {
            tipo: 'numero',
            valor: 41.82,
            tolerancia: 0.3,
            exibir: t`$CV_A = \frac{2{,}928}{7} \times 100 \approx 41{,}8\%$`,
            formato: 'em %',
            armadilhas: [{ valor: 45.18, explicacao: N_MENOS_1 }],
          },
        },
        {
          rotulo: 'CV da máquina B (em %)',
          resposta: {
            tipo: 'numero',
            valor: 64.34,
            tolerancia: 0.3,
            exibir: t`$CV_B = \frac{4{,}504}{7} \times 100 \approx 64{,}3\%$`,
            formato: 'em %',
            armadilhas: [{ valor: 69.5, explicacao: N_MENOS_1 }],
          },
        },
        {
          rotulo: 'Decisão',
          resposta: {
            tipo: 'opcao',
            opcoes: [
              'Descartar A, porque tem o menor CV',
              'Descartar B, porque tem o maior CV (produção menos regular)',
              'Tanto faz: as médias são iguais',
              'Descartar B, porque produz menos em média',
            ],
            correta: 1,
            porQueNao: {
              0: 'Menor CV quer dizer produção mais regular, o que é bom. Descarta-se a menos regular.',
              2: 'Médias iguais não tornam as máquinas iguais: a regularidade (dispersão) é diferente.',
              3: 'As duas produzem, em média, exatamente 7 por semana. A diferença está na dispersão.',
            },
          },
        },
      ],
      dicas: [
        'Comece pelas médias: as duas somam 49 em 7 semanas.',
        'Calcule os desvios em relação a 7, eleve ao quadrado e some: A dá 60 e B dá 142.',
        t`$s^2 = \frac{\text{soma}}{7}$; $s = \sqrt{s^2}$; $CV = \frac{s}{7} \times 100$.`,
      ],
      solucao: t`**Máquina A.** $\bar{x} = 49/7 = 7$. Desvios: $0, 5, -4, 0, -3, 3, -1$; quadrados: $0, 25, 16, 0, 9, 9, 1$, soma $60$.
$s^2 = 60/7 \approx 8{,}571$; $s \approx 2{,}928$; $CV_A \approx 41{,}8\%$.

**Máquina B.** $\bar{x} = 49/7 = 7$. Desvios: $-5, 3, -6, -2, 8, 0, 2$; quadrados: $25, 9, 36, 4, 64, 0, 4$, soma $142$.
$s^2 = 142/7 \approx 20{,}286$; $s \approx 4{,}504$; $CV_B \approx 64{,}3\%$.

**Decisão.** Descartar a **máquina B**: com a mesma produção média, a B varia muito mais de uma semana para outra, o que torna o planejamento mais difícil. Na prova, escreva essa justificativa: o enunciado pede.`,
      metodo: 'Coeficiente de variação para comparar regularidade',
    },
    {
      id: 't2-cv-ao-contrario',
      titulo: 'O CV ao contrário',
      nivel: 'avancado',
      enunciado: t`a) Um conjunto tem coeficiente de variação de 25% e desvio padrão 3. Qual é a média?

b) Todos os valores de um conjunto com média 20 e desvio padrão 4 são **multiplicados por 3**. Qual o novo CV?

c) No mesmo conjunto original (média 20, desvio padrão 4), **soma-se 5** a todos os valores. Qual o novo CV?`,
      itens: [
        {
          rotulo: 'a) Média',
          resposta: {
            tipo: 'numero',
            valor: 12,
            tolerancia: 0.01,
            exibir: t`$\bar{x} = \frac{s}{CV/100} = \frac{3}{0{,}25} = 12$`,
            armadilhas: [{ valor: 0.75, explicacao: t`Você multiplicou $3 \times 0{,}25$. Da fórmula $CV = \frac{s}{\bar{x}} \cdot 100$, isolando: $\bar{x} = \frac{s \cdot 100}{CV}$.` }],
          },
        },
        {
          rotulo: 'b) Novo CV, em %',
          resposta: {
            tipo: 'numero',
            valor: 20,
            tolerancia: 0.01,
            exibir: t`$CV = \frac{12}{60} \cdot 100 = 20\%$ (não muda)`,
            formato: 'em %',
            armadilhas: [{ valor: 60, explicacao: 'Multiplicar os valores por 3 multiplica a média **e** o desvio padrão por 3. A razão entre eles não muda.' }],
          },
        },
        {
          rotulo: 'c) Novo CV, em %',
          resposta: {
            tipo: 'numero',
            valor: 16,
            tolerancia: 0.01,
            exibir: t`$CV = \frac{4}{25} \cdot 100 = 16\%$`,
            formato: 'em %',
            armadilhas: [{ valor: 20, explicacao: 'Somar 5 não muda o desvio padrão (os desvios são os mesmos), mas muda a média para 25. O CV diminui.' }],
          },
        },
      ],
      dicas: [
        t`Isole a média em $CV = \frac{s}{\bar{x}} \times 100$.`,
        'Multiplicar todos os valores por uma constante multiplica a média e o desvio padrão pela mesma constante.',
        t`Somar uma constante desloca a média, mas não muda nenhum desvio $x_i - \bar{x}$.`,
      ],
      solucao: t`**a)** $CV = \frac{s}{\bar{x}} \times 100 \Rightarrow 25 = \frac{3}{\bar{x}} \times 100 \Rightarrow \bar{x} = \frac{300}{25} = 12$.

**b)** Nova média $= 3 \times 20 = 60$; novo desvio padrão $= 3 \times 4 = 12$. $CV = \frac{12}{60} \times 100 = 20\%$, igual ao original ($\frac{4}{20} \times 100 = 20\%$). **O CV não depende da unidade de medida**: é por isso que ele compara conjuntos em escalas diferentes.

**c)** Nova média $= 25$; desvio padrão continua $4$. $CV = \frac{4}{25} \times 100 = 16\%$.

**Ligação com a lista.** A questão 1 da Parte 2 é o item (a) com outros números: $CV = 20$ e $\bar{x} = 20$ dão $s = \frac{20 \times 20}{100} = 4$.`,
      metodo: 'Propriedades do desvio padrão e do CV',
    },
  ],
}

export const termos02: Termo[] = [
  { termo: 'Dispersão', definicao: 'O quanto os dados se espalham em torno da média. Quanto maior a medida de dispersão, menos a média sozinha representa o conjunto.', dia: 2 },
  { termo: 'Amplitude total (AT)', definicao: t`$AT = x_{max} - x_{min}$. Simples, mas só olha os dois extremos e é muito sensível a valores atípicos.`, dia: 2 },
  { termo: 'Desvio', definicao: t`A distância de um valor até a média: $x_i - \bar{x}$. A soma de todos os desvios é sempre zero.`, dia: 2 },
  { termo: 'Variância (s²)', definicao: t`Média dos quadrados dos desvios. O professor divide por $n$: $s^2 = \frac{\sum (x_i - \bar{x})^2}{n}$. Unidade ao quadrado.`, dia: 2 },
  { termo: 'Desvio padrão (s)', definicao: t`Raiz quadrada da variância: $s = \sqrt{s^2}$. Mesma unidade dos dados. Menor desvio padrão = dados mais consistentes.`, dia: 2 },
  { termo: 'Coeficiente de variação (CV)', definicao: t`$CV = \frac{s}{\bar{x}} \times 100$. Dispersão relativa, em %. Serve para comparar conjuntos com médias ou unidades diferentes.`, dia: 2 },
  { termo: 'Outlier (valor atípico)', definicao: 'Um valor muito distante dos demais. Afeta muito a amplitude e também a média e o desvio padrão; não afeta a mediana nem os quartis.', dia: 2 },
]
