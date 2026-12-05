import type { Dia, Termo } from '../../../tipos.ts'
import licao from '../licoes/topico-08.md?raw'

const t = String.raw

const SEM_COEFICIENTE = t`Você calculou a probabilidade de **uma** sequência só. Há $C_{n,x}$ sequências com o mesmo número de sucessos, todas com essa chance: multiplique pelo coeficiente $\frac{n!}{(n-x)!\,x!}$.`
const EXPOENTES_TROCADOS = t`Você trocou os expoentes. O $p$ (sucesso) vai elevado a $x$ (número de sucessos); o $q$ (falha), a $n - x$.`
const SIM_NAO = ['É binomial', 'Não é binomial']

export const topico08: Dia = {
  numero: 8,
  titulo: 'Distribuição binomial',
  resumo: 'As 4 condições, a fórmula P(X = x) = n!/((n−x)!x!)·pˣ·qⁿ⁻ˣ, "pelo menos" e "no máximo", e os atalhos μ = np e σ = √(npq).',
  assunto: 'Distribuições',
  prioridade: 'fundamental',
  requisitos: [5, 7],
  intro: [
    'A binomial é a distribuição de probabilidade mais cobrada do bimestre. Ela responde a perguntas como "de 4 alarmes, qual a chance de exatamente 3 funcionarem?" ou "numa turma de 15, qual a chance de haver 3 canhotos?".',
    'Ela junta tudo o que veio antes: combinação (quantas sequências), produto de independentes (a chance de cada sequência), complementar ("pelo menos") e a média e o desvio padrão de uma variável aleatória.',
  ],
  estudar: [
    'As 4 condições do experimento binomial',
    'De onde vem a fórmula: modos × probabilidade de cada modo',
    'P(X = x) = n!/((n−x)!·x!) · pˣ · qⁿ⁻ˣ',
    '"Pelo menos" e "no máximo": somar termos ou usar o complementar',
    'Média μ = np, variância σ² = npq e desvio padrão σ = √(npq)',
    'Reconhecer quando NÃO é binomial',
  ],
  roteiro: [
    { tempo: '0h00 – 0h45', atividade: 'Ler a lição. Escreva as 4 condições de memória antes de seguir.' },
    { tempo: '0h45 – 1h05', atividade: 'Visualização: mude n e p e veja o formato do gráfico, a média e o desvio padrão.' },
    { tempo: '1h05 – 2h30', atividade: 'Teste rápido e exercícios. Em cada um, anote n, p, q e x antes de calcular.' },
  ],
  licao,
  aulas: [],
  leituras: [],
  material: [
    { fonte: 'Aula 10 · Distribuição binomial (PDF)', trecho: 'definição e 4 condições', sobre: 'Experimento binomial e as 4 condições; exceção de amostras pequenas sem reposição.' },
    { fonte: 'Aula 10 · Distribuição binomial (PDF)', trecho: 'fórmula e exemplos', sobre: 'Alarmes (4 componentes), canhotos e a tabela binomial (só até n = 4). No slide 19, "n sucessos" deveria ser "x sucessos".' },
    { fonte: 'Aula 10 · Distribuição binomial (PDF)', trecho: 'média e desvio padrão', sobre: 'μ = np e σ = √(npq); acidentes aéreos (o slide escreve √0,12, o certo é √1,12) e método Ericsson.' },
    { fonte: 'Lista do 2º bimestre · Parte 1', trecho: 'questões 4, 15 a 25, 36 a 40', sobre: 'Identificação da binomial, cálculo de P(X = x), média e variância.' },
  ],
  quiz: [
    {
      pergunta: 'Qual destes NÃO é um experimento binomial?',
      opcoes: ['Lançar uma moeda 10 vezes e contar as caras', 'Tirar 3 bolas de uma urna de 20, sem reposição, e contar as pretas', 'Testar 4 alarmes independentes e contar os que funcionam', 'Chutar 10 questões de 5 alternativas e contar os acertos'],
      correta: 1,
      explicacao: 'Sem reposição, a probabilidade de sair preta muda a cada retirada: falha a condição 4 (p constante). Esse caso se resolve com combinação (Tópico 5).',
    },
    {
      pergunta: t`Numa binomial com $n = 10$ e $p = 0{,}3$, quanto vale a média?`,
      opcoes: ['0,3', '3', '2,1', '7'],
      correta: 1,
      explicacao: t`$\mu = np = 10 \times 0{,}3 = 3$. O valor 2,1 é a variância $npq = 10 \times 0{,}3 \times 0{,}7$.`,
    },
    {
      pergunta: t`Na fórmula binomial, o fator $\frac{n!}{(n-x)!\,x!}$ representa:`,
      opcoes: ['A probabilidade de uma sequência', 'O número de sequências com exatamente x sucessos', 'A média da distribuição', 'A probabilidade de pelo menos x sucessos'],
      correta: 1,
      explicacao: t`É $C_{n,x}$: de quantos modos se escolhem as $x$ posições dos sucessos entre as $n$ provas. A probabilidade de cada sequência é $p^x q^{n-x}$.`,
    },
    {
      pergunta: t`Com $n = 6$, qual conta dá $P(X \geq 1)$ mais rápido?`,
      opcoes: ['$P(1) + P(2) + P(3) + P(4) + P(5) + P(6)$', '$1 - P(0)$', '$1 - P(1)$', '$P(6)$'],
      correta: 1,
      explicacao: t`O contrário de "pelo menos 1" é "nenhum" ($X = 0$). Uma conta só: $1 - q^6$. Somar os seis termos dá o mesmo resultado, com mais trabalho.`,
    },
    {
      pergunta: t`Numa binomial, $\sigma^2 = 4$. Quanto vale o desvio padrão?`,
      opcoes: ['4', '2', '16', 'Falta saber n'],
      correta: 1,
      explicacao: t`$\sigma = \sqrt{\sigma^2} = \sqrt{4} = 2$. Não é preciso saber $n$ e $p$ separadamente.`,
    },
  ],
  tarefas: [],
  exercicios: [
    {
      id: 't8-pecas',
      titulo: 'Cinco peças',
      nivel: 'basico',
      enunciado: t`Uma máquina produz peças perfeitas com probabilidade $0{,}9$, de forma independente. Sorteiam-se 5 peças e $X$ é o número de peças perfeitas.`,
      itens: [
        { rotulo: 'a) P(X = 5)', resposta: { tipo: 'numero', valor: 0.59049, tolerancia: 0.0005, exibir: t`$0{,}9^5 \approx 0{,}5905$` } },
        { rotulo: 'b) P(X = 4)', resposta: { tipo: 'numero', valor: 0.32805, tolerancia: 0.0005, exibir: t`$5 \cdot 0{,}9^4 \cdot 0{,}1 \approx 0{,}3281$`, armadilhas: [{ valor: 0.06561, explicacao: SEM_COEFICIENTE }, { valor: 0.00045, explicacao: EXPOENTES_TROCADOS }] } },
        { rotulo: 'c) Média μ', resposta: { tipo: 'numero', valor: 4.5, tolerancia: 0.005, exibir: t`$np = 5 \cdot 0{,}9 = 4{,}5$` } },
        { rotulo: 'd) Desvio padrão σ', resposta: { tipo: 'numero', valor: Math.sqrt(0.45), tolerancia: 0.002, exibir: t`$\sqrt{5 \cdot 0{,}9 \cdot 0{,}1} = \sqrt{0{,}45} \approx 0{,}671$`, armadilhas: [{ valor: 0.45, explicacao: t`$npq = 0{,}45$ é a variância. O desvio padrão é a raiz.` }] } },
      ],
      dicas: [
        'Anote: n = 5, p = 0,9 (sucesso = peça perfeita), q = 0,1.',
        t`Para $X = 4$: há $C_{5,4} = 5$ posições possíveis para a peça com defeito.`,
      ],
      solucao: t`**Por que binomial.** 5 peças (n fixo), independentes, perfeita ou não (dois resultados), $p = 0{,}9$ sempre. As 4 condições valem.

**a)** $P(5) = \frac{5!}{0!\,5!} \cdot 0{,}9^5 \cdot 0{,}1^0 = 0{,}59049$.

**b)** $P(4) = \frac{5!}{1!\,4!} \cdot 0{,}9^4 \cdot 0{,}1^1 = 5 \times 0{,}6561 \times 0{,}1 = 0{,}32805$.

**c)** $\mu = np = 4{,}5$ peças perfeitas.

**d)** $\sigma = \sqrt{npq} = \sqrt{0{,}45} \approx 0{,}671$.

**Interpretação.** Em lotes de 5, o normal é ter 4 ou 5 peças perfeitas: juntas, essas duas possibilidades somam $0{,}9185$.`,
      metodo: 'Binomial: fórmula e parâmetros',
    },
    {
      id: 't8-gene',
      titulo: 'Um gene em 15 pessoas',
      nivel: 'intermediario',
      enunciado: t`Em certa população, 20% das pessoas têm um determinado gene. Escolhem-se 15 pessoas ao acaso (a população é grande, então as escolhas são praticamente independentes). Seja $X$ o número de pessoas com o gene.`,
      itens: [
        { rotulo: 'a) P(X = 3)', resposta: { tipo: 'numero', valor: 0.250139, tolerancia: 0.0005, exibir: t`$455 \cdot 0{,}2^3 \cdot 0{,}8^{12} \approx 0{,}2501$`, armadilhas: [{ valor: 0.2 ** 3 * 0.8 ** 12, explicacao: SEM_COEFICIENTE }, { valor: 455 * 0.8 ** 3 * 0.2 ** 12, explicacao: EXPOENTES_TROCADOS }] } },
        { rotulo: 'b) Média μ', resposta: { tipo: 'numero', valor: 3, tolerancia: 0.005, exibir: t`$15 \cdot 0{,}2 = 3$` } },
        { rotulo: 'c) Desvio padrão σ', resposta: { tipo: 'numero', valor: Math.sqrt(2.4), tolerancia: 0.003, exibir: t`$\sqrt{15 \cdot 0{,}2 \cdot 0{,}8} = \sqrt{2{,}4} \approx 1{,}549$`, armadilhas: [{ valor: 2.4, explicacao: 'Essa é a variância npq. Tire a raiz.' }] } },
      ],
      dicas: [
        t`$C_{15,3} = \frac{15 \times 14 \times 13}{3!} = 455$.`,
        t`$0{,}2^3 = 0{,}008$ e $0{,}8^{12} \approx 0{,}0687$. Use a calculadora e arredonde só no fim.`,
      ],
      solucao: t`**Dados.** $n = 15$, $p = 0{,}2$, $q = 0{,}8$, $x = 3$.

**a)** $P(3) = \frac{15!}{12!\,3!} \cdot 0{,}2^3 \cdot 0{,}8^{12} = 455 \times 0{,}008 \times 0{,}068719 \approx 0{,}2501$.

**b)** $\mu = 15 \times 0{,}2 = 3$.

**c)** $\sigma = \sqrt{15 \times 0{,}2 \times 0{,}8} = \sqrt{2{,}4} \approx 1{,}549$.

**Interpretação.** 3 é a média e também o valor mais provável: em cerca de 1 de cada 4 grupos de 15 pessoas, exatamente 3 têm o gene.

**Por que pode usar binomial.** Em rigor, escolher pessoas sem repetir é "sem reposição". Mas a população é grande e 15 é uma fração pequena dela: $p$ praticamente não muda. É a exceção que o professor cita na Aula 10.`,
      metodo: 'Binomial',
    },
    {
      id: 't8-tarefas',
      titulo: 'Tarefas no prazo',
      nivel: 'intermediario',
      enunciado: t`Um estagiário entrega cada tarefa no prazo com probabilidade $0{,}7$, independentemente das outras. Nesta semana ele recebeu 8 tarefas.`,
      itens: [
        { rotulo: 'a) Probabilidade de entregar exatamente 6 no prazo', resposta: { tipo: 'numero', valor: 0.296475, tolerancia: 0.0005, exibir: t`$28 \cdot 0{,}7^6 \cdot 0{,}3^2 \approx 0{,}2965$`, armadilhas: [{ valor: 0.7 ** 6 * 0.3 ** 2, explicacao: SEM_COEFICIENTE }, { valor: 28 * 0.3 ** 6 * 0.7 ** 2, explicacao: EXPOENTES_TROCADOS }] } },
        {
          rotulo: 'b) Probabilidade de entregar pelo menos 7 no prazo',
          resposta: {
            tipo: 'numero',
            valor: 0.255298,
            tolerancia: 0.0005,
            exibir: t`$P(7) + P(8) \approx 0{,}1977 + 0{,}0576 = 0{,}2553$`,
            armadilhas: [
              { valor: 0.197650, explicacao: 'Esse é só P(7). "Pelo menos 7" inclui também 8.' },
              { valor: 0.551774, explicacao: 'Você somou P(6) + P(7) + P(8): isso é "pelo menos 6". Comece em 7.' },
            ],
          },
        },
        { rotulo: 'c) Número esperado de tarefas no prazo', resposta: { tipo: 'numero', valor: 5.6, tolerancia: 0.005, exibir: t`$8 \cdot 0{,}7 = 5{,}6$` } },
      ],
      dicas: [
        t`$C_{8,6} = \frac{8 \times 7}{2} = 28$; $C_{8,7} = 8$; $C_{8,8} = 1$.`,
        '"Pelo menos 7" de 8: só dois termos, 7 e 8. Aqui é mais rápido somar do que usar o complementar.',
      ],
      solucao: t`**Dados.** $n = 8$, $p = 0{,}7$, $q = 0{,}3$.

**a)** $P(6) = 28 \times 0{,}7^6 \times 0{,}3^2 = 28 \times 0{,}117649 \times 0{,}09 \approx 0{,}2965$.

**b)**
- $P(7) = 8 \times 0{,}7^7 \times 0{,}3 = 8 \times 0{,}0823543 \times 0{,}3 \approx 0{,}1977$.
- $P(8) = 0{,}7^8 \approx 0{,}0576$.
- $P(X \geq 7) \approx 0{,}2553$.

**c)** $E(X) = \mu = np = 5{,}6$ tarefas.

**Quando usar o complementar.** Para "pelo menos 7", a soma direta tem 2 termos; o complementar teria 7 ($P(0)$ a $P(6)$). Escolha o lado com menos termos.`,
      metodo: 'Binomial com "pelo menos"',
    },
    {
      id: 't8-projetos',
      titulo: 'Projetos aprovados',
      nivel: 'avancado',
      fonte: 'Mesmos números da questão 40 da lista',
      enunciado: t`Cada projeto enviado a um edital é aprovado com probabilidade $0{,}3$, de forma independente. Uma empresa envia 5 projetos.`,
      itens: [
        { rotulo: 'a) Probabilidade de exatamente 2 aprovados', resposta: { tipo: 'numero', valor: 0.3087, tolerancia: 0.0005, exibir: t`$10 \cdot 0{,}3^2 \cdot 0{,}7^3 = 0{,}3087$`, armadilhas: [{ valor: 0.3 ** 2 * 0.7 ** 3, explicacao: SEM_COEFICIENTE }, { valor: 0.1323, explicacao: EXPOENTES_TROCADOS }] } },
        { rotulo: 'b) Probabilidade de pelo menos 1 aprovado', resposta: { tipo: 'numero', valor: 0.83193, tolerancia: 0.0005, exibir: t`$1 - 0{,}7^5 \approx 0{,}8319$`, armadilhas: [{ valor: 0.99757, explicacao: t`Você fez $1 - 0{,}3^5$, o contrário de "todos aprovados". O contrário de "pelo menos 1 aprovado" é "nenhum aprovado": $0{,}7^5$.` }, { valor: 0.36015, explicacao: 'Esse é P(X = 1), exatamente um. "Pelo menos 1" inclui 1, 2, 3, 4 e 5.' }] } },
        { rotulo: 'c) Variância do número de aprovados', resposta: { tipo: 'numero', valor: 1.05, tolerancia: 0.003, exibir: t`$5 \cdot 0{,}3 \cdot 0{,}7 = 1{,}05$`, armadilhas: [{ valor: Math.sqrt(1.05), explicacao: 'Esse é o desvio padrão. A variância é npq, sem raiz.' }, { valor: 1.5, explicacao: 'Essa é a média np. A variância é npq.' }] } },
        {
          rotulo: 'd) Se a empresa quiser ter, em média, 3 projetos aprovados, quantos projetos deve enviar?',
          resposta: { tipo: 'numero', valor: 10, tolerancia: 0, exibir: t`$n \cdot 0{,}3 = 3 \Rightarrow n = 10$`, armadilhas: [{ valor: 0.9, explicacao: 'Você multiplicou 3 × 0,3. A média é μ = np: aqui μ = 3 e p = 0,3, então n = 3/0,3.' }] },
        },
      ],
      dicas: [
        t`$C_{5,2} = 10$. Sucesso = aprovado, $p = 0{,}3$; $q = 0{,}7$.`,
        '"Pelo menos 1": use o complementar, 1 − P(nenhum).',
        t`Em (d), use $\mu = np$ ao contrário: $n = \frac{\mu}{p}$.`,
      ],
      solucao: t`**a)** $P(2) = \frac{5!}{3!\,2!} \cdot 0{,}3^2 \cdot 0{,}7^3 = 10 \times 0{,}09 \times 0{,}343 = 0{,}3087$.

**b)** $P(X \geq 1) = 1 - P(0) = 1 - 0{,}7^5 = 1 - 0{,}16807 = 0{,}83193$.

**c)** $\sigma^2 = npq = 5 \times 0{,}3 \times 0{,}7 = 1{,}05$. (O desvio padrão seria $\sqrt{1{,}05} \approx 1{,}025$.)

**d)** $np = 3 \Rightarrow n = \frac{3}{0{,}3} = 10$ projetos.

**Na lista.** A questão 40 pergunta a variância com $n = 5$ e $p = 0{,}3$: a resposta é 1,05. O erro comum é marcar o desvio padrão.`,
      metodo: 'Binomial: complementar e parâmetros',
    },
    {
      id: 't8-identificar',
      titulo: 'É binomial? E o resultado é incomum?',
      nivel: 'avancado',
      enunciado: 'Nos itens (a) a (c), decida se a variável X segue uma distribuição binomial. Nos itens (d) e (e), use os parâmetros da binomial.',
      itens: [
        { rotulo: 'a) Uma prova tem 10 questões de 4 alternativas; um aluno chuta todas. X = número de acertos.', resposta: { tipo: 'opcao', opcoes: SIM_NAO, correta: 0, porQueNao: { 1: 'Confira: 10 questões (n fixo), chutes independentes, acerta ou erra, p = 1/4 em todas. As 4 condições valem.' } } },
        { rotulo: 'b) Um dado é lançado até sair o 6. X = número de lançamentos.', resposta: { tipo: 'opcao', opcoes: SIM_NAO, correta: 1, porQueNao: { 0: 'O número de provas não é fixo: depende de quando sai o 6. Falha a condição 1. E X conta lançamentos, não sucessos.' } } },
        { rotulo: 'c) De uma caixa com 6 peças boas e 4 defeituosas, tiram-se 3 sem reposição. X = número de defeituosas.', resposta: { tipo: 'opcao', opcoes: SIM_NAO, correta: 1, porQueNao: { 0: 'Sem reposição numa caixa de 10, a chance de defeituosa muda a cada retirada (4/10, depois 3/9 ou 4/9...). Falha a condição 4. Resolva por combinação.' } } },
        { rotulo: 'd) Em 100 nascimentos com p = 0,5 de menina, qual o desvio padrão do número de meninas?', resposta: { tipo: 'numero', valor: 5, tolerancia: 0.01, exibir: t`$\sqrt{100 \cdot 0{,}5 \cdot 0{,}5} = 5$`, armadilhas: [{ valor: 25, explicacao: 'Essa é a variância. Tire a raiz.' }, { valor: 50, explicacao: 'Essa é a média np.' }] } },
        { rotulo: 'e) Nasceram 60 meninas. A quantos desvios padrão da média esse valor está?', resposta: { tipo: 'numero', valor: 2, tolerancia: 0.01, exibir: t`$\frac{60 - 50}{5} = 2$`, armadilhas: [{ valor: 10, explicacao: 'Essa é a distância em meninas. Divida pelo desvio padrão (5) para obter em desvios.' }, { valor: 0.4, explicacao: 'Você dividiu pela variância (25). Divida pelo desvio padrão, 5.' }] } },
      ],
      dicas: [
        'Para cada situação, teste as 4 condições: n fixo? independentes? dois resultados? p constante?',
        t`Em (e): distância até a média dividida pelo desvio padrão, $\frac{x - \mu}{\sigma}$.`,
      ],
      solucao: t`**a)** Binomial com $n = 10$ e $p = 0{,}25$.

**b)** Não: o número de provas não é fixo.

**c)** Não: sem reposição numa caixa pequena (3 de 10 é 30%, muito acima dos 5% que o professor cita), $p$ muda a cada retirada. $P(X = 1) = \frac{C_{4,1} \cdot C_{6,2}}{C_{10,3}} = \frac{60}{120} = 0{,}5$, pela contagem do Tópico 5.

**d)** $\mu = 50$; $\sigma = \sqrt{npq} = \sqrt{25} = 5$.

**e)** $\frac{60 - 50}{5} = 2$ desvios padrão acima da média.

**Interpretação.** No exemplo Ericsson da Aula 10, 75 meninas ficam a **5** desvios da média: muito longe. Aqui, 60 fica a 2. Uma regra prática dos livros (não está nos slides) chama de "incomum" o que passa de 2 desvios. 60 está bem no limite: não é um indício forte como 75.`,
      metodo: 'As 4 condições; μ e σ da binomial',
    },
  ],
}

export const termos08: Termo[] = [
  { termo: 'Experimento binomial', definicao: 'Experimento com n provas fixas, independentes, com dois resultados (sucesso/falha) e probabilidade de sucesso p constante.', dia: 8 },
  { termo: 'Distribuição binomial', definicao: t`$P(X = x) = \frac{n!}{(n-x)!\,x!}\, p^x q^{n-x}$, com $X$ = número de sucessos em $n$ provas.`, dia: 8 },
  { termo: 'Sucesso e falha', definicao: 'Os dois resultados de cada prova. "Sucesso" é só o resultado que estamos contando, mesmo que seja algo ruim (um defeito, por exemplo).', dia: 8 },
  { termo: 'q', definicao: t`Probabilidade de falha em uma prova: $q = 1 - p$.`, dia: 8 },
  { termo: 'Média e desvio padrão da binomial', definicao: t`$\mu = np$; $\sigma^2 = npq$; $\sigma = \sqrt{npq}$.`, dia: 8 },
]
