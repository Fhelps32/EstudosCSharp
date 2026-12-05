import type { Dia, Termo } from '../../../tipos.ts'
import licao from '../licoes/topico-03.md?raw'

const t = String.raw

const N_MENOS_1 = t`Você dividiu por $\sum f_i - 1$ (versão amostral). O formulário do professor divide por $\sum f_i$.`
const QUADRADO_PRODUTO = t`Você elevou ao quadrado o produto, $(x_i f_i)^2$. A coluna certa é $f_i \cdot x_i^2$: eleve o valor e só depois multiplique pela frequência.`

export const topico03: Dia = {
  numero: 3,
  titulo: 'Dispersão em tabelas de frequência',
  resumo: 'Variância, desvio padrão, CV e amplitude quando os dados vêm em tabela, com ou sem intervalos de classe.',
  assunto: 'Medidas de dispersão',
  prioridade: 'fundamental',
  requisitos: [1, 2],
  intro: [
    'Na prova, os dados quase sempre chegam numa tabela. A fórmula do formulário é uma só para tabelas com e sem classes; o que muda é de onde vem o xᵢ (o próprio valor ou o ponto médio da classe).',
    'O método é mecânico de propósito: quatro colunas, três somas, e sai tudo. Treine até não precisar pensar na ordem, para sobrar atenção para os detalhes (ponto médio, arredondamento).',
  ],
  estudar: [
    'Variância em tabela: s² = Σf·x²/Σf − x̄²',
    'Diferença entre tabela sem classes (x_i é o valor) e com classes (x_i é o ponto médio)',
    'Amplitude total com classes: AT = Lk − l1',
    'As colunas x_i·f_i, x_i², f_i·x_i² e como conferir as somas',
    'Por que não arredondar a média antes de calcular a variância',
    'Ler a dispersão: AT, AIQ, s², s, CV e o ponto fraco de cada uma',
  ],
  roteiro: [
    { tempo: '0h00 – 0h40', atividade: 'Ler a lição, refazendo no papel as duas tabelas resolvidas.' },
    { tempo: '0h40 – 0h55', atividade: 'Visualização da tabela com classes. Teste rápido.' },
    { tempo: '0h55 – 2h00', atividade: 'Exercícios: Tarefas 1c e 1b da Aula 7 e o desafio com somas prontas.' },
  ],
  licao,
  aulas: [],
  leituras: [],
  material: [
    { fonte: 'Aula 7 · Dispersão e Variabilidade (PPTX)', trecho: 'slide 10', sobre: 'Amplitude total com intervalos de classe ($AT = L_k - l_1$).' },
    { fonte: 'Aula 7 · Dispersão e Variabilidade (PPTX)', trecho: 'slides 13 a 15', sobre: 'Fórmulas da variância em tabela e os dois exemplos resolvidos (sem e com classes).' },
    { fonte: 'Aula 7 · Dispersão e Variabilidade (PPTX)', trecho: 'slide 17 (Tarefa)', sobre: 'Tarefas 1b (com classes) e 1c (sem classes). No slide, os itens b e c estão trocados de lugar com as tabelas; aqui cada tabela aparece com o seu enunciado.' },
    { fonte: 'Lista do 2º bimestre · Parte 2', trecho: 'questões 2 e 3', sobre: 'Desvio padrão e amplitude total de uma tabela com classes.' },
  ],
  quiz: [
    {
      pergunta: 'Numa tabela com intervalos de classe, qual valor entra como $x_i$ nas fórmulas?',
      opcoes: ['O limite inferior da classe', 'O limite superior da classe', 'O ponto médio da classe', 'A frequência da classe'],
      correta: 2,
      explicacao: t`Cada classe é representada pelo ponto médio $x_i = \frac{l_i + L_i}{2}$.`,
    },
    {
      pergunta: t`Na fórmula $s^2 = \frac{\sum f_i x_i^2}{\sum f_i} - \bar{x}^2$, o termo $f_i x_i^2$ é:`,
      opcoes: [t`$(f_i \cdot x_i)^2$`, t`$f_i \cdot (x_i^2)$`, '$(f_i + x_i)^2$', t`$f_i^2 \cdot x_i$`],
      correta: 1,
      explicacao: 'Eleva-se o valor ao quadrado e depois multiplica-se pela frequência.',
    },
    {
      pergunta: t`Uma tabela tem classes de $10 \vdash 15$ até $35 \vdash 40$. Qual a amplitude total?`,
      opcoes: ['5', '25', '30', '40'],
      correta: 2,
      explicacao: t`$AT = L_k - l_1 = 40 - 10 = 30$.`,
    },
    {
      pergunta: 'Calculando $s^2 = 25952 - 25921$, um colega arredondou a média 161 para 160. O que acontece?',
      opcoes: [
        'Nada relevante: é só 1 cm de diferença',
        'A variância muda completamente, porque a conta é a diferença de dois números grandes e próximos',
        'A variância fica igual, só o desvio padrão muda',
        'Só o CV muda',
      ],
      correta: 1,
      explicacao: t`Com $\bar{x} = 160$: $25952 - 25600 = 352$ em vez de 31. Diferenças de números grandes amplificam qualquer arredondamento. Arredonde só no fim.`,
    },
    {
      pergunta: 'Dois fornecedores entregam peças com o mesmo peso médio. O de menor desvio padrão é:',
      opcoes: ['Menos consistente', 'Mais consistente', 'Igualmente consistente, porque as médias são iguais', 'Impossível dizer sem o CV'],
      correta: 1,
      explicacao: 'Com médias iguais, menor desvio padrão significa pesos mais próximos da média, ou seja, mais consistência (questão 36 da lista).',
    },
  ],
  tarefas: [],
  exercicios: [
    {
      id: 't3-tarefa-1c',
      titulo: 'Tabela sem classes (Tarefa 1c da Aula 7)',
      nivel: 'basico',
      fonte: 'Aula 7, slide 17, Tarefa 1c',
      enunciado: t`Calcule a amplitude total, a variância, o desvio padrão e o CV:

| $i$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $x_i$ | 2 | 3 | 4 | 5 | 6 |
| $f_i$ | 2 | 13 | 7 | 5 | 3 |`,
      itens: [
        { rotulo: 'Amplitude total', resposta: { tipo: 'numero', valor: 4, tolerancia: 0, exibir: '$AT = 6 - 2 = 4$', armadilhas: [{ valor: 11, explicacao: 'Você subtraiu as frequências (13 − 2). A amplitude é entre os **valores** $x_i$, não entre as frequências.' }] } },
        {
          rotulo: 'Variância',
          resposta: {
            tipo: 'numero',
            valor: 1.2267,
            tolerancia: 0.01,
            exibir: t`$s^2 = \frac{470}{30} - 3{,}8^2 = 15{,}667 - 14{,}44 \approx 1{,}227$`,
            armadilhas: [
              { valor: 1.269, explicacao: N_MENOS_1 },
              { valor: 94.56, explicacao: QUADRADO_PRODUTO },
            ],
          },
        },
        { rotulo: 'Desvio padrão', resposta: { tipo: 'numero', valor: 1.1076, tolerancia: 0.01, exibir: t`$s \approx 1{,}108$`, armadilhas: [{ valor: 1.1265, explicacao: N_MENOS_1 }] } },
        {
          rotulo: 'CV (em %)',
          resposta: { tipo: 'numero', valor: 29.15, tolerancia: 0.3, exibir: t`$CV = \frac{1{,}108}{3{,}8} \times 100 \approx 29{,}1\%$`, formato: 'em %', armadilhas: [{ valor: 0.2915, explicacao: 'Faltou multiplicar por 100.' }] },
        },
      ],
      dicas: [
        t`Acrescente as colunas $x_i f_i$ e $f_i x_i^2$. $\sum f_i = 30$.`,
        t`$\sum x_i f_i = 114$ e $\sum f_i x_i^2 = 470$. Confira as suas somas antes de seguir.`,
        t`$\bar{x} = 114/30$; depois $s^2 = 470/30 - \bar{x}^2$.`,
      ],
      solucao: t`| $x_i$ | $f_i$ | $x_i f_i$ | $x_i^2$ | $f_i x_i^2$ |
|---|---|---|---|---|
| 2 | 2 | 4 | 4 | 8 |
| 3 | 13 | 39 | 9 | 117 |
| 4 | 7 | 28 | 16 | 112 |
| 5 | 5 | 25 | 25 | 125 |
| 6 | 3 | 18 | 36 | 108 |
| | **30** | **114** | | **470** |

- $AT = 6 - 2 = 4$
- $\bar{x} = \frac{114}{30} = 3{,}8$
- $s^2 = \frac{470}{30} - 3{,}8^2 = 15{,}6667 - 14{,}44 = 1{,}2267$
- $s = \sqrt{1{,}2267} \approx 1{,}108$
- $CV = \frac{1{,}108}{3{,}8} \times 100 \approx 29{,}1\%$`,
      metodo: 'Dispersão em distribuição sem intervalos de classe',
    },
    {
      id: 't3-tarefa-1b',
      titulo: 'Tabela com classes (Tarefa 1b da Aula 7)',
      nivel: 'intermediario',
      fonte: 'Aula 7, slide 17, Tarefa 1b',
      enunciado: t`Calcule a amplitude total, a média, a variância, o desvio padrão e o CV:

| Classes | $0 \vdash 6$ | $6 \vdash 12$ | $12 \vdash 18$ | $18 \vdash 24$ | $24 \vdash 30$ | $30 \vdash 36$ | $36 \vdash 42$ |
|---|---|---|---|---|---|---|---|
| $f_i$ | 10 | 15 | 8 | 7 | 5 | 4 | 1 |`,
      itens: [
        { rotulo: 'Amplitude total', resposta: { tipo: 'numero', valor: 42, tolerancia: 0, exibir: t`$AT = L_k - l_1 = 42 - 0 = 42$`, armadilhas: [{ valor: 36, explicacao: t`Você fez $39 - 3$ (pontos médios extremos). Com classes, a amplitude total é $L_k - l_1$.` }] } },
        {
          rotulo: 'Média',
          resposta: { tipo: 'numero', valor: 14.76, tolerancia: 0.01, exibir: t`$\bar{x} = 738/50 = 14{,}76$`, armadilhas: [{ valor: 11.76, explicacao: 'Você usou os limites inferiores das classes (0, 6, 12...) em vez dos pontos médios (3, 9, 15...). A média ficou meia classe abaixo.' }] },
        },
        {
          rotulo: 'Variância',
          resposta: {
            tipo: 'numero',
            valor: 96.4224,
            tolerancia: 0.5,
            exibir: t`$s^2 = \frac{15714}{50} - 14{,}76^2 = 314{,}28 - 217{,}8576 = 96{,}4224$`,
            armadilhas: [
              { valor: 98.39, explicacao: N_MENOS_1 },
              { valor: 1628.22, explicacao: QUADRADO_PRODUTO },
            ],
          },
        },
        { rotulo: 'Desvio padrão', resposta: { tipo: 'numero', valor: 9.8195, tolerancia: 0.05, exibir: t`$s \approx 9{,}82$`, armadilhas: [{ valor: 9.9192, explicacao: N_MENOS_1 }] } },
        { rotulo: 'CV (em %)', resposta: { tipo: 'numero', valor: 66.53, tolerancia: 0.4, exibir: t`$CV = \frac{9{,}82}{14{,}76} \times 100 \approx 66{,}5\%$`, formato: 'em %' } },
      ],
      dicas: [
        'Pontos médios: 3, 9, 15, 21, 27, 33, 39. Total de dados: 50.',
        t`Confira: $\sum x_i f_i = 738$ e $\sum f_i x_i^2 = 15714$.`,
        t`Não arredonde $\bar{x} = 14{,}76$: use o valor exato em $\bar{x}^2 = 217{,}8576$.`,
      ],
      solucao: t`| Classes | $x_i$ | $f_i$ | $x_i f_i$ | $x_i^2$ | $f_i x_i^2$ |
|---|---|---|---|---|---|
| 0 ⊢ 6 | 3 | 10 | 30 | 9 | 90 |
| 6 ⊢ 12 | 9 | 15 | 135 | 81 | 1215 |
| 12 ⊢ 18 | 15 | 8 | 120 | 225 | 1800 |
| 18 ⊢ 24 | 21 | 7 | 147 | 441 | 3087 |
| 24 ⊢ 30 | 27 | 5 | 135 | 729 | 3645 |
| 30 ⊢ 36 | 33 | 4 | 132 | 1089 | 4356 |
| 36 ⊢ 42 | 39 | 1 | 39 | 1521 | 1521 |
| | | **50** | **738** | | **15714** |

- $AT = 42 - 0 = 42$
- $\bar{x} = \frac{738}{50} = 14{,}76$
- $s^2 = \frac{15714}{50} - 14{,}76^2 = 314{,}28 - 217{,}8576 = 96{,}4224$
- $s = \sqrt{96{,}4224} \approx 9{,}82$
- $CV = \frac{9{,}82}{14{,}76} \times 100 \approx 66{,}5\%$

**Interpretação.** CV alto: os dados são muito dispersos em relação à média, o que combina com a tabela (muitos valores baixos e uma cauda até 42).`,
      metodo: 'Dispersão em distribuição com intervalos de classe',
    },
    {
      id: 't3-somas-prontas',
      titulo: 'Só com as somas',
      nivel: 'avancado',
      enunciado: t`De uma distribuição de frequências, só se sabe que:

$$\sum f_i = 20 \qquad \sum x_i f_i = 100 \qquad \sum f_i x_i^2 = 580$$

a) Calcule a média, a variância, o desvio padrão e o CV.

b) Se **todas as frequências** fossem dobradas (40 dados, com os mesmos valores nas mesmas proporções), o que aconteceria com o desvio padrão?`,
      itens: [
        { rotulo: 'Média', resposta: { tipo: 'numero', valor: 5, tolerancia: 0.001, exibir: t`$\bar{x} = 100/20 = 5$` } },
        {
          rotulo: 'Variância',
          resposta: {
            tipo: 'numero',
            valor: 4,
            tolerancia: 0.001,
            exibir: t`$s^2 = 580/20 - 5^2 = 29 - 25 = 4$`,
            armadilhas: [
              { valor: 29, explicacao: t`Você parou em $\frac{\sum f_i x_i^2}{\sum f_i} = 29$. Falta subtrair $\bar{x}^2 = 25$.` },
              { valor: 24, explicacao: t`Você subtraiu $\bar{x}$ em vez de $\bar{x}^2$.` },
            ],
          },
        },
        { rotulo: 'Desvio padrão', resposta: { tipo: 'numero', valor: 2, tolerancia: 0.001, exibir: t`$s = \sqrt{4} = 2$` } },
        { rotulo: 'CV (em %)', resposta: { tipo: 'numero', valor: 40, tolerancia: 0.01, exibir: t`$CV = \frac{2}{5} \times 100 = 40\%$`, formato: 'em %' } },
        {
          rotulo: 'b) Com as frequências dobradas, o desvio padrão...',
          resposta: {
            tipo: 'opcao',
            opcoes: ['dobra', 'cai pela metade', 'fica igual', 'é multiplicado por √2'],
            correta: 2,
            porQueNao: {
              0: t`Dobrar as frequências dobra $\sum f_i$, $\sum x_i f_i$ e $\sum f_i x_i^2$. As razões $\frac{\sum x_i f_i}{\sum f_i}$ e $\frac{\sum f_i x_i^2}{\sum f_i}$ não mudam.`,
              1: 'Mais dados com a mesma distribuição não reduzem o espalhamento: os valores continuam nas mesmas proporções.',
              3: 'Não há raiz envolvida: todas as somas dobram, e as razões continuam iguais.',
            },
          },
        },
      ],
      dicas: [
        'Não é preciso a tabela: a fórmula do formulário só usa essas três somas.',
        t`$s^2 = \frac{580}{20} - \bar{x}^2$.`,
        'Para (b): o que acontece com cada uma das três somas se todas as frequências dobrarem?',
      ],
      solucao: t`**a)**
- $\bar{x} = \frac{100}{20} = 5$
- $s^2 = \frac{580}{20} - 5^2 = 29 - 25 = 4$
- $s = 2$
- $CV = \frac{2}{5} \times 100 = 40\%$

**b)** Com as frequências dobradas, $\sum f_i = 40$, $\sum x_i f_i = 200$, $\sum f_i x_i^2 = 1160$. Então $\bar{x} = 5$ e $s^2 = 29 - 25 = 4$: **nada muda**. Variância e desvio padrão dependem das **proporções** de cada valor, não de quantos dados há. Essa é a mesma ideia que torna $fr_i$ (frequência relativa) suficiente para descrever a distribuição.`,
      metodo: 'Fórmula da variância em tabela a partir das somas',
    },
  ],
}

export const termos03: Termo[] = [
  { termo: 'Distribuição de frequência', definicao: 'Tabela que diz quantas vezes cada valor (ou cada faixa de valores) aparece. Pode ser sem intervalos de classe (valores exatos) ou com intervalos de classe.', dia: 3 },
  { termo: 'Classe', definicao: t`Faixa de valores numa tabela, como $150 \vdash 154$ (inclui 150, exclui 154). Nas contas, é representada pelo ponto médio.`, dia: 3 },
  { termo: 'Amplitude de classe (h)', definicao: t`Largura de uma classe: $h_i = L_i - l_i$.`, dia: 3 },
]
