import type { Dia, Termo } from '../../../tipos.ts'
import licao from '../licoes/topico-07.md?raw'

const t = String.raw

const TIPOS = ['Discreta', 'Contínua']

export const topico07: Dia = {
  numero: 7,
  titulo: 'Variáveis aleatórias e valor esperado',
  resumo: 'Transformar resultados em números: distribuição de probabilidade, as duas condições, média μ, variância σ², valor esperado E(x) e o vocabulário FMP, FDP e FDA.',
  assunto: 'Distribuições',
  prioridade: 'fundamental',
  requisitos: [4, 6],
  intro: [
    'Uma variável aleatória associa um número a cada resultado de um experimento: quantas caras, quantos acidentes, quanto se ganha numa aposta. Listando cada valor com sua probabilidade, temos uma distribuição de probabilidade.',
    'As contas são as do Tópico 3, com uma diferença importante: o peso de cada valor é a sua probabilidade, e por isso não se divide por n. Na prova, isso aparece como tabela para completar, como "esta função é uma distribuição?" e como valor esperado de jogos.',
  ],
  estudar: [
    'Variável aleatória discreta (conta) e contínua (mede)',
    'Distribuição de probabilidade e as duas condições: soma 1 e cada P entre 0 e 1',
    'Média μ = Σx·P(x)',
    'Variância σ² = Σx²·P(x) − μ² e desvio padrão σ',
    'Valor esperado E(x) e ganho líquido com sinal',
    'Vocabulário das contínuas: FMP, FDP, FDA, P(ponto) = 0',
  ],
  roteiro: [
    { tempo: '0h00 – 0h40', atividade: 'Ler a lição. Refaça à mão a tabela de x·P(x) e x²·P(x) dos acidentes.' },
    { tempo: '0h40 – 0h55', atividade: 'Visualização: acompanhe a montagem de μ e σ² linha a linha.' },
    { tempo: '0h55 – 2h00', atividade: 'Teste rápido e exercícios. Monte sempre a tabela com as colunas x, P(x), x·P(x), x²·P(x).' },
  ],
  licao,
  aulas: [],
  leituras: [],
  material: [
    { fonte: 'Aula 9 · Variáveis aleatórias (PDF)', trecho: 'definições e exemplos', sobre: 'Variável aleatória, discreta × contínua, distribuição dos acidentes aéreos, condições necessárias, f(x) = (x+3)/15.' },
    { fonte: 'Aula 9 · Variáveis aleatórias (PDF)', trecho: 'média, variância e valor esperado', sobre: 'μ = Σx·P(x), σ² = Σx²·P(x) − μ², E(x) e o jogo dos três algarismos.' },
    { fonte: 'Lista do 2º bimestre · Parte 1', trecho: 'questões 3, 7, 11, 28, 32 e 38', sobre: 'Média de uma distribuição e vocabulário de FMP, FDP e FDA.' },
  ],
  quiz: [
    {
      pergunta: 'Qual destas variáveis é contínua?',
      opcoes: ['Número de filhos de uma família', 'Número de carros num estacionamento', 'Altura de um aluno', 'Número de caras em 10 lançamentos'],
      correta: 2,
      explicacao: 'Altura é medida e pode assumir qualquer valor num intervalo (1,7231... m): é contínua. As outras são contagens: discretas.',
    },
    {
      pergunta: t`A tabela $x$: 1, 2, 3 com $P(x)$: 0,5; 0,4; 0,3 é uma distribuição de probabilidade?`,
      opcoes: ['Sim', 'Não, porque a soma é 1,2', 'Não, porque há probabilidade maior que 0,5', 'Só se x for contínua'],
      correta: 1,
      explicacao: t`$0{,}5 + 0{,}4 + 0{,}3 = 1{,}2 \neq 1$: falha a primeira condição.`,
    },
    {
      pergunta: t`Para $x$: 0, 1, 2 com $P(x)$: 0,5; 0,3; 0,2, quanto vale $\mu$?`,
      opcoes: ['1', '0,7', '0,333', '0,5'],
      correta: 1,
      explicacao: t`$\mu = 0 \cdot 0{,}5 + 1 \cdot 0{,}3 + 2 \cdot 0{,}2 = 0{,}7$. A alternativa 1 é a média simples de 0, 1 e 2, que ignora as probabilidades.`,
    },
    {
      pergunta: 'Num jogo, o valor esperado do ganho é −0,50 por aposta. Isso significa que:',
      opcoes: ['Em cada aposta, o jogador perde exatamente 0,50', 'A longo prazo, o jogador perde em média 0,50 por aposta', 'O jogador nunca ganha', 'A probabilidade de perder é 50%'],
      correta: 1,
      explicacao: 'O valor esperado é uma média de longo prazo. Numa aposta isolada o jogador ganha o prêmio ou perde o valor apostado; nunca perde "0,50".',
    },
    {
      pergunta: t`$X$ é uma variável contínua. Quanto vale $P(X = 3)$?`,
      opcoes: ['Depende da FDP', 'Zero', 'f(3)', '1'],
      correta: 1,
      explicacao: t`Na contínua, probabilidade é área sob a curva, e um ponto não tem largura: $P(X = 3) = 0$. Repare que $f(3)$ (a altura da FDP) pode ser positiva sem ser uma probabilidade.`,
    },
  ],
  tarefas: [],
  exercicios: [
    {
      id: 't7-distribuicao-valida',
      titulo: 'É uma distribuição?',
      nivel: 'basico',
      enunciado: 'Diga se cada tabela ou função pode ser a distribuição de probabilidade de uma variável aleatória.',
      itens: [
        {
          rotulo: t`a) $f(x) = \frac{x}{6}$, para $x = 1, 2, 3$`,
          resposta: { tipo: 'opcao', opcoes: ['Pode', 'Não pode'], correta: 0, porQueNao: { 1: t`Teste as duas condições: $\frac{1}{6}, \frac{2}{6}, \frac{3}{6}$ estão entre 0 e 1, e a soma é $\frac{6}{6} = 1$. As duas valem.` } },
        },
        {
          rotulo: t`b) $x$: 0, 1, 2 com $P(x)$: 0,5; 0,3; 0,3`,
          resposta: { tipo: 'opcao', opcoes: ['Pode', 'Não pode'], correta: 1, porQueNao: { 0: t`Some: $0{,}5 + 0{,}3 + 0{,}3 = 1{,}1$. A soma precisa ser exatamente 1.` } },
        },
        {
          rotulo: t`c) $x$: 0, 1, 2 com $P(x)$: 0,6; 0,6; −0,2`,
          resposta: { tipo: 'opcao', opcoes: ['Pode', 'Não pode'], correta: 1, porQueNao: { 0: 'A soma dá 1, mas isso não basta: −0,2 é negativo, e toda probabilidade fica entre 0 e 1.' } },
        },
        {
          rotulo: 'd) Quatro moedas honestas são lançadas e X = número de caras. Quanto vale P(X ≥ 3)?',
          resposta: {
            tipo: 'numero',
            valor: 5 / 16,
            tolerancia: 0.002,
            exibir: t`$\frac{4 + 1}{16} = \frac{5}{16} = 0{,}3125$`,
            formato: 'decimal, fração ou %',
            armadilhas: [{ valor: 4 / 16, explicacao: 'Você contou só X = 3. "Maior ou igual a 3" inclui também X = 4 (todas caras): 4 + 1 = 5 sequências.' }, { valor: 2 / 5, explicacao: 'Você tratou os valores 0, 1, 2, 3, 4 como igualmente prováveis. Eles não são: o espaço equiprovável é o das 16 sequências.' }],
          },
        },
      ],
      dicas: [
        'As duas condições: cada probabilidade entre 0 e 1, e a soma de todas igual a 1. Teste as duas, sempre.',
        'Para (d): são 2⁴ = 16 sequências igualmente prováveis. Quantas têm exatamente 3 caras? E 4?',
      ],
      solucao: t`**a)** $f(1) = \frac{1}{6}$, $f(2) = \frac{2}{6}$, $f(3) = \frac{3}{6}$: todos entre 0 e 1; soma $= 1$. **Pode.**

**b)** Soma $= 1{,}1 \neq 1$. **Não pode.**

**c)** A soma é 1, mas $P(2) = -0{,}2 < 0$. **Não pode.** Esse é o caso que pega quem testa só a soma.

**d)** Sequências com 3 caras: $C_{4,3} = 4$ (a coroa pode estar em 4 posições). Com 4 caras: 1. $P(X \geq 3) = \frac{4 + 1}{16} = \frac{5}{16} = 0{,}3125$.

A distribuição completa de X é:

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $P(x)$ | $\frac{1}{16}$ | $\frac{4}{16}$ | $\frac{6}{16}$ | $\frac{4}{16}$ | $\frac{1}{16}$ |

Soma: $\frac{16}{16} = 1$. É o exemplo das 4 moedas da Aula 9.`,
      metodo: 'Condições de uma distribuição de probabilidade',
    },
    {
      id: 't7-media-desvio',
      titulo: 'Média e desvio padrão de uma distribuição',
      nivel: 'intermediario',
      enunciado: t`O número $X$ de chamados que um técnico atende por hora tem a distribuição:

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $P(x)$ | 0,1 | 0,3 | 0,4 | 0,2 |`,
      itens: [
        { rotulo: 'a) Média μ', resposta: { tipo: 'numero', valor: 1.7, tolerancia: 0.005, exibir: '1,7 chamados', armadilhas: [{ valor: 1.5, explicacao: t`Essa é a média simples de 0, 1, 2 e 3. Os valores têm pesos diferentes: $\mu = \sum x \cdot P(x)$.` }, { valor: 0.425, explicacao: t`Você dividiu $\sum x \cdot P(x)$ por 4. Não se divide: as probabilidades já somam 1.` }] } },
        { rotulo: 'b) Variância σ²', resposta: { tipo: 'numero', valor: 0.81, tolerancia: 0.005, exibir: t`$3{,}7 - 1{,}7^2 = 0{,}81$`, armadilhas: [{ valor: 3.7, explicacao: t`Esse é $\sum x^2 P(x)$. Falta subtrair $\mu^2$.` }, { valor: 2, explicacao: t`Você subtraiu $\mu$ em vez de $\mu^2$: $3{,}7 - 1{,}7$. O certo é $3{,}7 - 1{,}7^2 = 3{,}7 - 2{,}89$.` }] } },
        { rotulo: 'c) Desvio padrão σ', resposta: { tipo: 'numero', valor: 0.9, tolerancia: 0.005, exibir: t`$\sqrt{0{,}81} = 0{,}9$ chamado`, armadilhas: [{ valor: 0.81, explicacao: 'Essa é a variância. O desvio padrão é a raiz dela.' }] } },
      ],
      dicas: [
        'Monte uma tabela com as colunas x, P(x), x·P(x), x² e x²·P(x).',
        t`A soma da coluna $x \cdot P(x)$ é $\mu$. A soma da coluna $x^2 \cdot P(x)$ entra na variância.`,
        t`$\sigma^2 = \sum x^2 P(x) - \mu^2$. Cuidado: é $\mu$ **ao quadrado**.`,
      ],
      solucao: t`| $x$ | $P(x)$ | $x \cdot P(x)$ | $x^2$ | $x^2 \cdot P(x)$ |
|---|---|---|---|---|
| 0 | 0,1 | 0 | 0 | 0 |
| 1 | 0,3 | 0,3 | 1 | 0,3 |
| 2 | 0,4 | 0,8 | 4 | 1,6 |
| 3 | 0,2 | 0,6 | 9 | 1,8 |
| | **1** | **1,7** | | **3,7** |

**a)** $\mu = 1{,}7$ chamados por hora.

**b)** $\sigma^2 = 3{,}7 - 1{,}7^2 = 3{,}7 - 2{,}89 = 0{,}81$.

**c)** $\sigma = \sqrt{0{,}81} = 0{,}9$ chamado.

**Interpretação.** O técnico atende, em média, 1,7 chamados por hora, com variação típica de 0,9 chamado.

**Outro caminho para (b).** Pela definição: $\sum (x - \mu)^2 P(x) = 2{,}89 \cdot 0{,}1 + 0{,}49 \cdot 0{,}3 + 0{,}09 \cdot 0{,}4 + 1{,}69 \cdot 0{,}2 = 0{,}289 + 0{,}147 + 0{,}036 + 0{,}338 = 0{,}81$.`,
      metodo: 'μ = Σx·P(x) e σ² = Σx²·P(x) − μ²',
    },
    {
      id: 't7-valor-k',
      titulo: 'A probabilidade que falta',
      nivel: 'intermediario',
      enunciado: t`Uma variável aleatória tem a distribuição abaixo, em que $k$ é desconhecido.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $P(x)$ | 0,2 | 0,4 | $k$ | 0,1 |`,
      itens: [
        { rotulo: 'a) Valor de k', resposta: { tipo: 'numero', valor: 0.3, tolerancia: 0.002, exibir: '1 − 0,7 = 0,3' } },
        { rotulo: 'b) Média μ', resposta: { tipo: 'numero', valor: 1.3, tolerancia: 0.005, exibir: '0 + 0,4 + 0,6 + 0,3 = 1,3', armadilhas: [{ valor: 0.7, explicacao: t`Você deixou o termo de $x = 2$ de fora. Depois de achar $k$, use $2 \cdot 0{,}3 = 0{,}6$.` }, { valor: 1.5, explicacao: 'Essa é a média simples de 0, 1, 2, 3. Use os pesos P(x).' }] } },
        { rotulo: 'c) P(X ≥ 2)', resposta: { tipo: 'numero', valor: 0.4, tolerancia: 0.002, exibir: '0,3 + 0,1 = 0,4', armadilhas: [{ valor: 0.1, explicacao: 'Você somou só X = 3. "Maior ou igual a 2" inclui X = 2.' }] } },
      ],
      dicas: ['Use a primeira condição: a soma de todas as probabilidades é 1.', 'Com k encontrado, a tabela está completa: calcule μ normalmente.'],
      solucao: t`**a)** $0{,}2 + 0{,}4 + k + 0{,}1 = 1 \Rightarrow k = 0{,}3$. Como $0 \leq 0{,}3 \leq 1$, a segunda condição também vale.

**b)** $\mu = 0 \cdot 0{,}2 + 1 \cdot 0{,}4 + 2 \cdot 0{,}3 + 3 \cdot 0{,}1 = 0{,}4 + 0{,}6 + 0{,}3 = 1{,}3$.

**c)** $P(X \geq 2) = P(2) + P(3) = 0{,}3 + 0{,}1 = 0{,}4$. Pelo complementar: $1 - P(0) - P(1) = 1 - 0{,}6 = 0{,}4$.`,
      metodo: 'Soma das probabilidades = 1',
    },
    {
      id: 't7-rifa',
      titulo: 'A rifa da formatura',
      nivel: 'avancado',
      enunciado: 'Uma turma vende 200 bilhetes de rifa a R\\$ 5,00 cada. Será sorteado um único prêmio de R\\$ 600,00. Você compra um bilhete.',
      itens: [
        {
          rotulo: 'a) Valor esperado do seu ganho líquido, em reais',
          resposta: {
            tipo: 'numero',
            valor: -2,
            tolerancia: 0.005,
            exibir: t`$595 \cdot \frac{1}{200} + (-5) \cdot \frac{199}{200} = -2{,}00$`,
            armadilhas: [
              { valor: 7.95, explicacao: 'Você escreveu a perda com sinal positivo. Perder o bilhete é ganhar −5.' },
              { valor: -1.975, explicacao: 'Você usou o prêmio inteiro (600) como ganho. Quem ganha também pagou o bilhete: o ganho líquido é 600 − 5 = 595.' },
              { valor: 3, explicacao: 'Esse é o valor esperado só do prêmio (600/200). Falta descontar o preço do bilhete.' },
            ],
          },
        },
        {
          rotulo: 'b) Preço do bilhete que tornaria a rifa um jogo justo (E = 0), em reais',
          resposta: { tipo: 'numero', valor: 3, tolerancia: 0.01, exibir: 'R\\$ 3,00', armadilhas: [{ valor: 5, explicacao: 'Esse é o preço atual, com E = −2. Procure o preço c que faz E = 0.' }] },
        },
        {
          rotulo: 'c) Quanto a turma arrecada, em média, por bilhete vendido?',
          resposta: { tipo: 'numero', valor: 2, tolerancia: 0.005, exibir: 'R\\$ 2,00 (o oposto do seu E)', armadilhas: [{ valor: 5, explicacao: 'R\\$ 5,00 é o que entra por bilhete, mas a turma paga o prêmio. Lucro: (200 × 5 − 600)/200.' }] },
        },
      ],
      dicas: [
        'Defina X como o seu ganho líquido. Quais são os dois valores possíveis, com sinal?',
        'Se você ganha: recebe 600, mas pagou 5. Se perde: perdeu os 5.',
        t`Para (b), chame o preço de $c$: $E = (600 - c) \cdot \frac{1}{200} - c \cdot \frac{199}{200}$. Iguale a zero.`,
      ],
      solucao: t`**a)** $X = 595$ com probabilidade $\frac{1}{200}$; $X = -5$ com probabilidade $\frac{199}{200}$.
$$E(x) = 595 \cdot 0{,}005 + (-5) \cdot 0{,}995 = 2{,}975 - 4{,}975 = -2{,}00$$

**b)** Com preço $c$: $E = \frac{600 - c}{200} - \frac{199c}{200} = \frac{600 - 200c}{200} = 3 - c$. $E = 0 \Rightarrow c = 3$.

**c)** A turma ganha o que os compradores perdem: em média R\$ 2,00 por bilhete. Conferindo: arrecada $200 \times 5 = 1000$, paga 600, lucro 400, e $\frac{400}{200} = 2$.

**Outro caminho para (a).** $E = \frac{600}{200} - 5 = 3 - 5 = -2$: o valor esperado do prêmio menos o preço (que você paga sempre).`,
      metodo: 'Valor esperado com ganho líquido',
    },
    {
      id: 't7-classificar',
      titulo: 'Discreta, contínua, FMP, FDP ou FDA?',
      nivel: 'avancado',
      fonte: 'Vocabulário cobrado nas questões 3, 11, 28, 32 e 38 da lista',
      enunciado: 'Classifique cada situação.',
      itens: [
        { rotulo: 'a) Número de e-mails recebidos em uma hora', resposta: { tipo: 'opcao', opcoes: TIPOS, correta: 0, porQueNao: { 1: 'É uma contagem: 0, 1, 2, ... Não existe 2,5 e-mails.' } } },
        { rotulo: 'b) Tempo de espera na fila do banco', resposta: { tipo: 'opcao', opcoes: TIPOS, correta: 1, porQueNao: { 0: 'Tempo é medido e pode assumir qualquer valor num intervalo (3,27 min...).' } } },
        { rotulo: 'c) Peso de um pacote de café, em gramas', resposta: { tipo: 'opcao', opcoes: TIPOS, correta: 1, porQueNao: { 0: 'Peso é medido: 500,3 g, 499,87 g... qualquer valor num intervalo.' } } },
        {
          rotulo: t`d) A função $F(x) = P(X \leq x)$ é a:`,
          resposta: { tipo: 'opcao', opcoes: ['FMP', 'FDP', 'FDA'], correta: 2, porQueNao: { 0: 'A FMP dá P(X = x), a probabilidade de um valor exato (só discretas).', 1: 'A FDP é a curva de densidade de uma contínua; a probabilidade é a área sob ela.' } },
        },
        {
          rotulo: 'e) Para uma variável contínua, a probabilidade de X estar entre a e b é:',
          resposta: { tipo: 'opcao', opcoes: ['f(b) − f(a)', 'A área sob a FDP entre a e b', 'A soma dos valores da FMP entre a e b', 'Sempre zero'], correta: 1, porQueNao: { 0: 'f é a densidade, não a acumulada. Com a FDA, sim: F(b) − F(a).', 2: 'FMP é para discretas.', 3: 'Zero é a probabilidade de um ponto, não de um intervalo.' } },
        },
      ],
      dicas: ['Discreta: você conta. Contínua: você mede.', 'FMP = massa (discreta, valor exato). FDP = densidade (contínua, área). FDA = acumulada (até x).'],
      solucao: t`**a)** Discreta (contagem). **b)** Contínua (medida de tempo). **c)** Contínua (medida de peso).

**d)** FDA: $F(x) = P(X \leq x)$ acumula a probabilidade até $x$.

**e)** Área sob a FDP entre $a$ e $b$. Equivalente: $F(b) - F(a)$, pela FDA.

**Material.** Os slides tratam só de variáveis discretas. Este vocabulário vem da lista (Parte 1), por isso está aqui.`,
      metodo: 'Classificação de variáveis e funções',
    },
  ],
}

export const termos07: Termo[] = [
  { termo: 'Variável aleatória', definicao: 'Função que associa um número a cada resultado de um experimento aleatório (por exemplo, o número de caras).', dia: 7 },
  { termo: 'Variável discreta', definicao: 'Assume valores que se podem contar (0, 1, 2, ...). Exemplo: número de filhos.', dia: 7 },
  { termo: 'Variável contínua', definicao: 'Assume qualquer valor num intervalo; resulta de uma medida. Exemplo: altura, tempo.', dia: 7 },
  { termo: 'Distribuição de probabilidade', definicao: t`Lista dos valores de X com suas probabilidades. Condições: $\sum P(x) = 1$ e $0 \leq P(x) \leq 1$.`, dia: 7 },
  { termo: 'Valor esperado E(x)', definicao: t`$E(x) = \sum x \cdot P(x)$: a média de longo prazo da variável. Igual a $\mu$.`, dia: 7 },
  { termo: 'FMP', definicao: t`Função Massa de Probabilidade: dá $P(X = x)$ para variáveis discretas.`, dia: 7 },
  { termo: 'FDP', definicao: 'Função Densidade de Probabilidade: curva de uma variável contínua; a probabilidade de um intervalo é a área sob ela, e a área total é 1.', dia: 7 },
  { termo: 'FDA', definicao: t`Função de Distribuição Acumulada: $F(x) = P(X \leq x)$.`, dia: 7 },
]
