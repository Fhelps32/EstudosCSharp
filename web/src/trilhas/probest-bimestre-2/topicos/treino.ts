import type { Exercicio } from '../../../tipos.ts'

const t = String.raw

// Exercícios extras de treino, 3 por tópico, para quem já estudou a matéria e quer praticar.
// Entram no fim da lista de exercícios de cada tópico (veja topicos/index.ts) e no Treino de exercícios.
// Cada item traz "porque" (a explicação que aparece ao acertar e na correção) e armadilhas dos erros mais comuns.

const N_MENOS_1 = t`Você dividiu por $n - 1$ (variância amostral, como no Excel e em muitas calculadoras). O professor divide por $n$: refaça a última divisão.`
const SEM_MEDIA_2 = t`Você parou em $\frac{\sum x^2}{n}$ e esqueceu de subtrair $\bar{x}^2$.`
const SEM_COEFICIENTE = t`Faltou o coeficiente $\frac{n!}{(n-x)!\,x!}$: esse valor é a probabilidade de **uma** sequência só. Os sucessos podem estar em várias posições diferentes.`
const EXPOENTES_TROCADOS = t`Os expoentes estão trocados: $p$ vai elevado ao número de **sucessos** ($x$) e $q$ ao número de fracassos ($n - x$).`

export const treino: Record<number, Exercicio[]> = {
  // ---------------------------------------------------------------- Tópico 1
  1: [
    {
      id: 't1-treino-salarios',
      titulo: 'Sete salários e um valor fora da curva',
      nivel: 'basico',
      enunciado: t`Os salários (em mil reais) dos 7 funcionários de uma pequena empresa são:

$$2,\ 3,\ 3,\ 4,\ 5,\ 6,\ 12$$`,
      itens: [
        {
          rotulo: 'a) Média',
          resposta: {
            tipo: 'numero',
            valor: 5,
            tolerancia: 0.01,
            exibir: t`$\bar{x} = \frac{35}{7} = 5$`,
            armadilhas: [{ valor: 35 / 6, explicacao: 'Você dividiu a soma (35) por 6. A média divide pelo número de dados: são **7** salários.' }],
          },
          porque: 'A média soma todos os valores e divide pela quantidade de dados.',
        },
        {
          rotulo: 'b) Mediana',
          resposta: {
            tipo: 'numero',
            valor: 4,
            tolerancia: 0.01,
            exibir: t`$Md = x_{(4)} = 4$`,
            armadilhas: [
              { valor: 4.5, explicacao: t`Você fez a média do 4º e do 5º valores, como se $n$ fosse par. Com $n = 7$ (ímpar), a mediana é o valor do meio: a posição $\frac{7 + 1}{2} = 4$.` },
              { valor: 3, explicacao: t`Você parou na posição $\frac{7}{2} = 3{,}5$ e pegou o 3º valor. Com $n$ ímpar, a posição da mediana é $\frac{n + 1}{2} = 4$.` },
            ],
          },
          porque: t`Com os dados em ordem e $n = 7$ ímpar, a mediana é o valor da posição $\frac{n+1}{2} = 4$: há 3 salários abaixo e 3 acima.`,
        },
        {
          rotulo: 'c) Qual medida representa melhor o salário típico dessa empresa?',
          resposta: {
            tipo: 'opcao',
            opcoes: ['A média, porque usa todos os valores', 'A mediana, porque o salário de 12 mil puxa a média para cima', 'As duas, porque dão quase o mesmo valor', 'Nenhuma: só a amplitude descreve esses dados'],
            correta: 1,
            porQueNao: {
              0: 'Usar todos os valores é justamente o problema aqui: o 12, muito acima dos outros, puxa a média. Quatro dos sete salários ficam abaixo da média (5 mil) e só dois ficam acima.',
              2: 'A média (5) fica acima de 4 dos 7 salários; a mediana (4) fica exatamente no meio. A diferença é causada pelo valor atípico.',
              3: 'A amplitude mede dispersão, não o valor típico.',
            },
          },
          porque: 'A mediana não é afetada por valores extremos: trocar o 12 por 100 não mudaria a mediana, mas mudaria muito a média.',
        },
      ],
      dicas: ['Os dados já estão em ordem. Some todos para a média.', t`São 7 dados (ímpar): a mediana é o da posição $\frac{7+1}{2}$.`],
      solucao: t`**a)** $\sum x_i = 2 + 3 + 3 + 4 + 5 + 6 + 12 = 35$, então $\bar{x} = \frac{35}{7} = 5$ mil reais.

**b)** Os dados já estão em ordem e $n = 7$ é ímpar: a mediana é o 4º valor, $Md = 4$ mil reais.

**c)** O salário de 12 mil é um **valor atípico**: ele sozinho leva a média para 5, acima de 4 dos 7 salários. A mediana (4) continua no meio dos dados. Quando há valores extremos, a mediana representa melhor o valor típico.`,
      metodo: 'Média e mediana de dados brutos',
    },
    {
      id: 't1-treino-classes',
      titulo: 'Média e quartis de uma tabela com classes',
      nivel: 'intermediario',
      enunciado: t`As idades dos 40 participantes de um curso estão agrupadas abaixo.

| Idade | $20 \vdash 30$ | $30 \vdash 40$ | $40 \vdash 50$ | $50 \vdash 60$ | $60 \vdash 70$ |
|---|---|---|---|---|---|
| $f_i$ | 4 | 10 | 15 | 7 | 4 |

Calcule a média, o primeiro quartil, a mediana e o terceiro quartil.`,
      itens: [
        {
          rotulo: 'a) Média',
          resposta: {
            tipo: 'numero',
            valor: 44.25,
            tolerancia: 0.01,
            exibir: t`$\bar{x} = \frac{1770}{40} = 44{,}25$`,
            armadilhas: [{ valor: 45, explicacao: 'Você fez a média simples dos pontos médios (25, 35, 45, 55, 65). Cada ponto médio precisa ser multiplicado pela frequência da classe.' }],
          },
          porque: t`Com classes, cada dado é representado pelo ponto médio da sua classe: $\bar{x} = \frac{\sum x_i f_i}{\sum f_i}$, com $x_i$ = ponto médio.`,
        },
        {
          rotulo: 'b) Primeiro quartil Q1',
          resposta: {
            tipo: 'numero',
            valor: 36,
            tolerancia: 0.01,
            exibir: t`$Q_1 = 30 + \frac{(10 - 4) \cdot 10}{10} = 36$`,
            armadilhas: [{ valor: 26, explicacao: t`Você usou como $F_{ant}$ o acumulado da própria classe (14). $F_{ant}$ é o da classe **anterior**: 4. O resultado caiu fora da classe, sinal de erro.` }],
          },
          porque: t`A posição de $Q_1$ é $\frac{40}{4} = 10$. A primeira classe com $F_i \geq 10$ é $30 \vdash 40$ ($F = 14$), e o 10º dado está 6 posições dentro dela.`,
        },
        {
          rotulo: 'c) Mediana',
          resposta: {
            tipo: 'numero',
            valor: 44,
            tolerancia: 0.01,
            exibir: t`$Md = 40 + \frac{(20 - 14) \cdot 10}{15} = 44$`,
            armadilhas: [
              { valor: 34, explicacao: t`Você usou como $F_{ant}$ o acumulado da própria classe (29). $F_{ant}$ é o da classe **anterior**: 14.` },
              { valor: 45, explicacao: 'Você deu o ponto médio da classe mediana. A fórmula situa a posição 20 dentro da classe: ela não fica necessariamente no meio.' },
            ],
          },
          porque: t`A posição é $\frac{40}{2} = 20$, na classe $40 \vdash 50$ ($F = 29$). O 20º dado é o 6º dos 15 dessa classe: $40 + \frac{6}{15} \cdot 10 = 44$.`,
        },
        {
          rotulo: 'd) Terceiro quartil Q3',
          resposta: {
            tipo: 'numero',
            valor: 50 + 10 / 7,
            tolerancia: 0.01,
            exibir: t`$Q_3 = 50 + \frac{(30 - 29) \cdot 10}{7} \approx 51{,}43$`,
            armadilhas: [{ valor: 40 + (16 * 10) / 15, explicacao: t`Você usou a classe $40 \vdash 50$, mas o acumulado dela é 29, que não chega à posição 30. A classe do $Q_3$ é a seguinte, $50 \vdash 60$.` }],
          },
          porque: t`A posição é $\frac{3 \cdot 40}{4} = 30$. O acumulado chega a 29 em $40 \vdash 50$, então o 30º dado é o primeiro da classe $50 \vdash 60$.`,
        },
      ],
      dicas: [
        'Monte as colunas: ponto médio (25, 35, 45, 55, 65), $x_i f_i$ e acumulada $F_i$ (4, 14, 29, 36, 40).',
        t`Posições: $Q_1 \to 10$, $Md \to 20$, $Q_3 \to 30$. Para cada uma, ache a **primeira** classe cujo $F_i$ alcança a posição.`,
        t`Fórmula: $S = l^* + \frac{(\text{posição} - F_{ant}) \cdot h}{f^*}$, com $h = 10$.`,
      ],
      solucao: t`**Colunas.** Pontos médios 25, 35, 45, 55, 65; $x_i f_i$ = 100, 350, 675, 385, 260 (soma 1770); $F_i$ = 4, 14, 29, 36, 40.

**a)** $\bar{x} = \frac{1770}{40} = 44{,}25$ anos.

**b)** Posição $\frac{40}{4} = 10$: classe $30 \vdash 40$ ($F_{ant} = 4$, $f^* = 10$).
$$Q_1 = 30 + \frac{(10 - 4) \times 10}{10} = 36$$

**c)** Posição $\frac{40}{2} = 20$: classe $40 \vdash 50$ ($F_{ant} = 14$, $f^* = 15$).
$$Md = 40 + \frac{(20 - 14) \times 10}{15} = 44$$

**d)** Posição $\frac{3 \cdot 40}{4} = 30$: a classe $40 \vdash 50$ acumula só 29, então é $50 \vdash 60$ ($F_{ant} = 29$, $f^* = 7$).
$$Q_3 = 50 + \frac{(30 - 29) \times 10}{7} \approx 51{,}43$$

**Conferência.** Cada separatriz caiu dentro da sua classe, e $Q_1 < Md < Q_3$. A média (44,25) está perto da mediana (44): a distribuição é quase simétrica.`,
      metodo: 'Média e separatrizes em dados agrupados em classes',
    },
    {
      id: 't1-treino-frequencia-perdida',
      titulo: 'A frequência que sumiu',
      nivel: 'avancado',
      enunciado: t`Numa pesquisa, perguntou-se a cada pessoa quantos livros leu no ano. A frequência de quem leu 3 livros se perdeu, mas sabe-se que a média foi **2,4 livros**.

| Livros ($x_i$) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f_i$ | 3 | 5 | $k$ | 2 |`,
      itens: [
        {
          rotulo: 'a) O valor de k',
          resposta: {
            tipo: 'numero',
            valor: 5,
            tolerancia: 0.01,
            exibir: t`$\frac{21 + 3k}{10 + k} = 2{,}4 \Rightarrow k = 5$`,
            armadilhas: [{ valor: 1, explicacao: t`Você dividiu por 10, esquecendo que $k$ também entra no total de pessoas: $\sum f_i = 10 + k$.` }],
          },
          porque: t`A média é $\frac{\sum x_i f_i}{\sum f_i}$, e tanto o numerador quanto o denominador dependem de $k$. Igualando a 2,4: $21 + 3k = 24 + 2{,}4k$, então $0{,}6k = 3$.`,
        },
        {
          rotulo: 'b) Mediana',
          resposta: {
            tipo: 'numero',
            valor: 2,
            tolerancia: 0.01,
            exibir: t`$n = 15$; o 8º dado é 2`,
            armadilhas: [{ valor: 2.5, explicacao: 'Você pegou o meio da lista de valores distintos (1, 2, 3, 4). A mediana é o valor do meio dos **15 dados**: o 8º.' }],
          },
          porque: t`Com $k = 5$ são 15 pessoas; a mediana é o 8º dado. A acumulada é 3, 8, 13, 15: o 8º dado ainda é 2.`,
        },
        {
          rotulo: 'c) Quantas pessoas leram mais livros do que a média?',
          resposta: {
            tipo: 'numero',
            valor: 7,
            tolerancia: 0,
            exibir: '5 + 2 = 7 pessoas (leram 3 ou 4)',
            armadilhas: [{ valor: 2, explicacao: 'Você contou os **valores** acima da média (3 e 4). A pergunta é quantas **pessoas**: some as frequências deles.' }],
          },
          porque: 'Acima de 2,4 estão os valores 3 e 4, com frequências 5 e 2.',
        },
      ],
      dicas: [
        t`Escreva $\sum f_i$ e $\sum x_i f_i$ em função de $k$: $10 + k$ e $3 + 10 + 3k + 8 = 21 + 3k$.`,
        t`Monte a equação $\frac{21 + 3k}{10 + k} = 2{,}4$ e isole $k$.`,
        'Para a mediana, faça a coluna acumulada com o $k$ encontrado.',
      ],
      solucao: t`**a)** $\sum f_i = 10 + k$ e $\sum x_i f_i = 1 \cdot 3 + 2 \cdot 5 + 3k + 4 \cdot 2 = 21 + 3k$.
$$\frac{21 + 3k}{10 + k} = 2{,}4 \Rightarrow 21 + 3k = 24 + 2{,}4k \Rightarrow 0{,}6k = 3 \Rightarrow k = 5$$
Conferindo: $\frac{36}{15} = 2{,}4$.

**b)** São $n = 15$ pessoas (ímpar): a mediana é o 8º dado. Acumulada: 3, 8, 13, 15. O 8º dado é o último com valor 2: $Md = 2$.

**c)** Leram mais de 2,4 livros quem leu 3 ou 4: $5 + 2 = 7$ pessoas.

**Ideia que vale para a prova.** Uma frequência desconhecida entra no numerador **e** no denominador da média.`,
      metodo: 'Média ponderada com frequência desconhecida',
    },
  ],

  // ---------------------------------------------------------------- Tópico 2
  2: [
    {
      id: 't2-treino-tempos',
      titulo: 'Cinco tempos de entrega',
      nivel: 'basico',
      enunciado: t`Os tempos de entrega (em minutos) de 5 pedidos foram:

$$12,\ 15,\ 9,\ 14,\ 10$$

Calcule a variância, o desvio padrão e o coeficiente de variação (divida por $n$, como o professor).`,
      itens: [
        {
          rotulo: 'a) Variância',
          resposta: {
            tipo: 'numero',
            valor: 5.2,
            tolerancia: 0.01,
            exibir: t`$s^2 = \frac{0 + 9 + 9 + 4 + 4}{5} = \frac{26}{5} = 5{,}2$`,
            armadilhas: [
              { valor: 6.5, explicacao: N_MENOS_1 },
              { valor: 0, explicacao: 'Você somou os desvios sem elevar ao quadrado: eles sempre somam zero. Eleve cada desvio ao quadrado antes de somar.' },
              { valor: 26, explicacao: t`Você parou na soma dos quadrados dos desvios (26). Falta dividir por $n = 5$.` },
            ],
          },
          porque: t`A média é 12; os desvios são $0, 3, -3, 2, -2$, cujos quadrados somam 26. A variância é a média desses quadrados.`,
        },
        {
          rotulo: 'b) Desvio padrão',
          resposta: {
            tipo: 'numero',
            valor: Math.sqrt(5.2),
            tolerancia: 0.01,
            exibir: t`$s = \sqrt{5{,}2} \approx 2{,}28$`,
            armadilhas: [{ valor: Math.sqrt(6.5), explicacao: N_MENOS_1 }],
          },
          porque: 'O desvio padrão é a raiz da variância e volta para a unidade dos dados (minutos).',
        },
        {
          rotulo: 'c) CV (em %)',
          resposta: {
            tipo: 'numero',
            valor: (Math.sqrt(5.2) / 12) * 100,
            tolerancia: 0.15,
            formato: 'em %',
            exibir: t`$CV = \frac{2{,}28}{12} \times 100 \approx 19{,}0\%$`,
            armadilhas: [{ valor: (Math.sqrt(6.5) / 12) * 100, explicacao: N_MENOS_1 }],
          },
          porque: t`O CV compara o desvio padrão com a média: $\frac{s}{\bar{x}} \times 100$.`,
        },
      ],
      dicas: ['A média é 60 ÷ 5 = 12.', 'Desvios: 0, 3, −3, 2, −2. Eleve ao quadrado, some e divida por 5.'],
      solucao: t`- $\bar{x} = \frac{12 + 15 + 9 + 14 + 10}{5} = \frac{60}{5} = 12$.
- Desvios: $0, 3, -3, 2, -2$. Quadrados: $0, 9, 9, 4, 4$, soma $26$.
- $s^2 = \frac{26}{5} = 5{,}2$ min².
- $s = \sqrt{5{,}2} \approx 2{,}28$ min.
- $CV = \frac{2{,}28}{12} \times 100 \approx 19{,}0\%$.

**Interpretação.** As entregas variam, tipicamente, 2,3 minutos em torno de 12: um processo razoavelmente regular.`,
      metodo: 'Variância, desvio padrão e CV de dados brutos',
    },
    {
      id: 't2-treino-mesmo-desvio',
      titulo: 'Mesmo desvio padrão, dispersões diferentes',
      nivel: 'intermediario',
      enunciado: t`Duas turmas fizeram provas diferentes:

| Turma | Notas |
|---|---|
| A | 6, 7, 8, 9, 10 |
| B | 2, 3, 4, 5, 6 |`,
      itens: [
        {
          rotulo: 'a) Desvio padrão da turma A',
          resposta: { tipo: 'numero', valor: Math.SQRT2, tolerancia: 0.01, exibir: t`$s_A = \sqrt{\frac{10}{5}} = \sqrt{2} \approx 1{,}414$`, armadilhas: [{ valor: Math.sqrt(2.5), explicacao: N_MENOS_1 }] },
          porque: t`Média 8; desvios $-2, -1, 0, 1, 2$; quadrados somam 10; $s^2 = 2$.`,
        },
        {
          rotulo: 'b) Desvio padrão da turma B',
          resposta: { tipo: 'numero', valor: Math.SQRT2, tolerancia: 0.01, exibir: t`$s_B = \sqrt{2} \approx 1{,}414$`, armadilhas: [{ valor: Math.sqrt(2.5), explicacao: N_MENOS_1 }] },
          porque: 'A turma B é a turma A com 4 pontos a menos em cada nota: os desvios em relação à média são os mesmos.',
        },
        {
          rotulo: 'c) CV da turma A (em %)',
          resposta: { tipo: 'numero', valor: (Math.SQRT2 / 8) * 100, tolerancia: 0.15, formato: 'em %', exibir: t`$CV_A = \frac{1{,}414}{8} \times 100 \approx 17{,}7\%$` },
          porque: t`$CV = \frac{s}{\bar{x}} \times 100$, com $\bar{x}_A = 8$.`,
        },
        {
          rotulo: 'd) CV da turma B (em %)',
          resposta: { tipo: 'numero', valor: (Math.SQRT2 / 4) * 100, tolerancia: 0.15, formato: 'em %', exibir: t`$CV_B = \frac{1{,}414}{4} \times 100 \approx 35{,}4\%$` },
          porque: t`Mesmo $s$, mas média 4: o mesmo espalhamento pesa o dobro em relação à média.`,
        },
        {
          rotulo: 'e) Qual turma é relativamente mais dispersa?',
          resposta: {
            tipo: 'opcao',
            opcoes: ['A turma A', 'A turma B', 'As duas igualmente, porque o desvio padrão é igual', 'Não dá para comparar turmas com provas diferentes'],
            correta: 1,
            porQueNao: {
              0: 'A turma A tem o menor CV (17,7%): é a mais homogênea em termos relativos.',
              2: 'O desvio padrão igual mostra o mesmo espalhamento **absoluto**. Com médias diferentes, a comparação relativa é pelo CV.',
              3: 'Dá, e é exatamente para isso que serve o CV: ele não depende da escala nem da média de cada conjunto.',
            },
          },
          porque: 'Com médias diferentes, compara-se o CV: 35,4% na B contra 17,7% na A.',
        },
      ],
      dicas: ['As médias são 8 (A) e 4 (B).', 'Os desvios das duas turmas são iguais: −2, −1, 0, 1, 2.', t`$CV = \frac{s}{\bar{x}} \times 100$.`],
      solucao: t`**Médias.** $\bar{x}_A = 40/5 = 8$; $\bar{x}_B = 20/5 = 4$.

**Desvios padrão.** Nas duas turmas os desvios são $-2, -1, 0, 1, 2$ (quadrados somam 10): $s^2 = 2$ e $s = \sqrt{2} \approx 1{,}414$ nas duas.

**CVs.** $CV_A = \frac{1{,}414}{8} \times 100 \approx 17{,}7\%$; $CV_B = \frac{1{,}414}{4} \times 100 \approx 35{,}4\%$.

**Conclusão.** O espalhamento absoluto é o mesmo, mas na turma B ele é grande **em relação à média**. A turma B é relativamente mais dispersa. Esse é o tipo de pergunta em que o desvio padrão sozinho engana.`,
      metodo: 'Desvio padrão × coeficiente de variação',
    },
    {
      id: 't2-treino-somas',
      titulo: 'Só com as somas, e um dado a mais',
      nivel: 'avancado',
      enunciado: t`De um conjunto de 12 valores, sabe-se que $\sum x_i = 84$ e $\sum x_i^2 = 642$.

a) Calcule a média, a variância e o desvio padrão.

b) Acrescenta-se ao conjunto um 13º valor, **igual à média**. Qual a nova variância?`,
      itens: [
        { rotulo: 'a) Média', resposta: { tipo: 'numero', valor: 7, tolerancia: 0.001, exibir: t`$\bar{x} = \frac{84}{12} = 7$` }, porque: t`$\bar{x} = \frac{\sum x_i}{n}$.` },
        {
          rotulo: 'a) Variância',
          resposta: {
            tipo: 'numero',
            valor: 4.5,
            tolerancia: 0.01,
            exibir: t`$s^2 = \frac{642}{12} - 7^2 = 53{,}5 - 49 = 4{,}5$`,
            armadilhas: [
              { valor: 53.5, explicacao: SEM_MEDIA_2 },
              { valor: 46.5, explicacao: t`Você subtraiu $\bar{x}$ (7) em vez de $\bar{x}^2$ (49).` },
              { valor: 54 / 11, explicacao: N_MENOS_1 },
            ],
          },
          porque: t`Pela forma rápida, $s^2 = \frac{\sum x_i^2}{n} - \bar{x}^2$: a média dos quadrados menos o quadrado da média.`,
        },
        { rotulo: 'a) Desvio padrão', resposta: { tipo: 'numero', valor: Math.sqrt(4.5), tolerancia: 0.01, exibir: t`$s = \sqrt{4{,}5} \approx 2{,}121$` }, porque: 'Raiz da variância.' },
        {
          rotulo: 'b) Nova variância, com o 13º valor',
          resposta: {
            tipo: 'numero',
            valor: 54 / 13,
            tolerancia: 0.01,
            exibir: t`$s^2 = \frac{691}{13} - 7^2 = \frac{54}{13} \approx 4{,}154$`,
            armadilhas: [{ valor: 4.5, explicacao: 'O valor novo tem desvio zero, então a soma dos quadrados dos desvios não muda (54). Mas agora ela é dividida por 13, não por 12: a variância **diminui**.' }],
          },
          porque: t`A soma dos quadrados dos desvios continua $54$ (o valor novo tem desvio 0), mas $n$ passa a 13: $\frac{54}{13} < \frac{54}{12}$.`,
        },
      ],
      dicas: [
        t`Use $s^2 = \frac{\sum x_i^2}{n} - \bar{x}^2$.`,
        t`Para (b): o 13º valor é 7. Atualize as somas: $\sum x_i = 91$ e $\sum x_i^2 = 642 + 49 = 691$, com $n = 13$.`,
      ],
      solucao: t`**a)**
- $\bar{x} = \frac{84}{12} = 7$.
- $s^2 = \frac{642}{12} - 7^2 = 53{,}5 - 49 = 4{,}5$.
- $s = \sqrt{4{,}5} \approx 2{,}121$.

**b)** Com o valor 7 acrescentado: $n = 13$, $\sum x_i = 91$ (a média continua 7) e $\sum x_i^2 = 691$.
$$s^2 = \frac{691}{13} - 49 = \frac{54}{13} \approx 4{,}154$$

**Por que diminui.** A soma dos quadrados dos desvios era $12 \times 4{,}5 = 54$. O valor novo tem desvio zero, então ela continua 54, mas agora dividida por 13. Acrescentar valores perto da média **reduz** a dispersão.`,
      metodo: 'Fórmula rápida da variância',
    },
  ],

  // ---------------------------------------------------------------- Tópico 3
  3: [
    {
      id: 't3-treino-tabela',
      titulo: 'Filhos por família',
      nivel: 'basico',
      enunciado: t`Pesquisou-se o número de filhos de 10 famílias:

| Filhos ($x_i$) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f_i$ | 2 | 3 | 4 | 1 |

Calcule a média, a variância, o desvio padrão e o CV.`,
      itens: [
        {
          rotulo: 'a) Média',
          resposta: { tipo: 'numero', valor: 2.4, tolerancia: 0.01, exibir: t`$\bar{x} = \frac{24}{10} = 2{,}4$`, armadilhas: [{ valor: 2.5, explicacao: t`Você fez a média simples de 1, 2, 3 e 4. Cada valor aparece um número diferente de vezes: use $\frac{\sum x_i f_i}{\sum f_i}$.` }] },
          porque: t`$\sum x_i f_i = 2 + 6 + 12 + 4 = 24$ em 10 famílias.`,
        },
        {
          rotulo: 'b) Variância',
          resposta: {
            tipo: 'numero',
            valor: 0.84,
            tolerancia: 0.01,
            exibir: t`$s^2 = \frac{66}{10} - 2{,}4^2 = 6{,}6 - 5{,}76 = 0{,}84$`,
            armadilhas: [
              { valor: 6.6, explicacao: SEM_MEDIA_2 },
              { valor: 0.84 * (10 / 9), explicacao: N_MENOS_1 },
              { valor: 1.25, explicacao: 'Você calculou a variância de 1, 2, 3, 4 sem as frequências. Cada $x_i^2$ precisa ser multiplicado por $f_i$.' },
            ],
          },
          porque: t`$\sum f_i x_i^2 = 2 \cdot 1 + 3 \cdot 4 + 4 \cdot 9 + 1 \cdot 16 = 66$. Pela fórmula da tabela, $s^2 = \frac{\sum f_i x_i^2}{\sum f_i} - \bar{x}^2$.`,
        },
        {
          rotulo: 'c) Desvio padrão',
          resposta: { tipo: 'numero', valor: Math.sqrt(0.84), tolerancia: 0.01, exibir: t`$s = \sqrt{0{,}84} \approx 0{,}917$`, armadilhas: [{ valor: Math.sqrt(0.84 * (10 / 9)), explicacao: N_MENOS_1 }] },
          porque: 'Raiz da variância, de volta à unidade "filhos".',
        },
        {
          rotulo: 'd) CV (em %)',
          resposta: { tipo: 'numero', valor: (Math.sqrt(0.84) / 2.4) * 100, tolerancia: 0.2, formato: 'em %', exibir: t`$CV = \frac{0{,}917}{2{,}4} \times 100 \approx 38{,}2\%$` },
          porque: t`$CV = \frac{s}{\bar{x}} \times 100$.`,
        },
      ],
      dicas: ['Monte as colunas $x_i f_i$ (2, 6, 12, 4) e $x_i^2 f_i$ (2, 12, 36, 16).', t`$s^2 = \frac{\sum f_i x_i^2}{\sum f_i} - \bar{x}^2$.`],
      solucao: t`| $x_i$ | $f_i$ | $x_i f_i$ | $x_i^2 f_i$ |
|---|---|---|---|
| 1 | 2 | 2 | 2 |
| 2 | 3 | 6 | 12 |
| 3 | 4 | 12 | 36 |
| 4 | 1 | 4 | 16 |
| **Total** | **10** | **24** | **66** |

- $\bar{x} = \frac{24}{10} = 2{,}4$ filhos.
- $s^2 = \frac{66}{10} - 2{,}4^2 = 6{,}6 - 5{,}76 = 0{,}84$.
- $s = \sqrt{0{,}84} \approx 0{,}917$ filho.
- $CV = \frac{0{,}917}{2{,}4} \times 100 \approx 38{,}2\%$.`,
      metodo: 'Variância em tabela sem classes',
    },
    {
      id: 't3-treino-classes',
      titulo: 'Tempo de espera com classes',
      nivel: 'intermediario',
      enunciado: t`O tempo de espera (em minutos) de 20 clientes de um banco foi agrupado:

| Minutos | $0 \vdash 4$ | $4 \vdash 8$ | $8 \vdash 12$ | $12 \vdash 16$ |
|---|---|---|---|---|
| $f_i$ | 3 | 7 | 6 | 4 |

Calcule a média, a variância, o desvio padrão e o CV.`,
      itens: [
        {
          rotulo: 'a) Média',
          resposta: {
            tipo: 'numero',
            valor: 8.2,
            tolerancia: 0.01,
            exibir: t`$\bar{x} = \frac{164}{20} = 8{,}2$`,
            armadilhas: [
              { valor: 6.2, explicacao: 'Você usou o limite **inferior** de cada classe. Com classes, o representante é o **ponto médio**: 2, 6, 10, 14.' },
              { valor: 10.2, explicacao: 'Você usou o limite **superior** de cada classe. Com classes, o representante é o **ponto médio**: 2, 6, 10, 14.' },
              { valor: 8, explicacao: 'Você fez a média simples dos pontos médios. Cada um precisa ser multiplicado pela frequência da classe.' },
            ],
          },
          porque: t`Pontos médios 2, 6, 10, 14; $\sum x_i f_i = 6 + 42 + 60 + 56 = 164$.`,
        },
        {
          rotulo: 'b) Variância',
          resposta: {
            tipo: 'numero',
            valor: 15.16,
            tolerancia: 0.02,
            exibir: t`$s^2 = \frac{1648}{20} - 8{,}2^2 = 82{,}4 - 67{,}24 = 15{,}16$`,
            armadilhas: [
              { valor: 82.4, explicacao: SEM_MEDIA_2 },
              { valor: 15.16 * (20 / 19), explicacao: N_MENOS_1 },
            ],
          },
          porque: t`$\sum f_i x_i^2 = 3 \cdot 4 + 7 \cdot 36 + 6 \cdot 100 + 4 \cdot 196 = 1648$, com $x_i$ = ponto médio.`,
        },
        { rotulo: 'c) Desvio padrão', resposta: { tipo: 'numero', valor: Math.sqrt(15.16), tolerancia: 0.01, exibir: t`$s = \sqrt{15{,}16} \approx 3{,}894$`, armadilhas: [{ valor: Math.sqrt(15.16 * (20 / 19)), explicacao: N_MENOS_1 }] }, porque: 'Raiz da variância.' },
        { rotulo: 'd) CV (em %)', resposta: { tipo: 'numero', valor: (Math.sqrt(15.16) / 8.2) * 100, tolerancia: 0.2, formato: 'em %', exibir: t`$CV = \frac{3{,}894}{8{,}2} \times 100 \approx 47{,}5\%$` }, porque: t`$CV = \frac{s}{\bar{x}} \times 100$.` },
      ],
      dicas: ['Pontos médios: 2, 6, 10, 14.', 'Colunas: $x_i f_i$ = 6, 42, 60, 56 e $x_i^2 f_i$ = 12, 252, 600, 784.'],
      solucao: t`| Classe | $x_i$ | $f_i$ | $x_i f_i$ | $x_i^2 f_i$ |
|---|---|---|---|---|
| $0 \vdash 4$ | 2 | 3 | 6 | 12 |
| $4 \vdash 8$ | 6 | 7 | 42 | 252 |
| $8 \vdash 12$ | 10 | 6 | 60 | 600 |
| $12 \vdash 16$ | 14 | 4 | 56 | 784 |
| **Total** | | **20** | **164** | **1648** |

- $\bar{x} = \frac{164}{20} = 8{,}2$ min.
- $s^2 = \frac{1648}{20} - 8{,}2^2 = 82{,}4 - 67{,}24 = 15{,}16$ min².
- $s = \sqrt{15{,}16} \approx 3{,}89$ min.
- $CV = \frac{3{,}89}{8{,}2} \times 100 \approx 47{,}5\%$: espera bem irregular.`,
      metodo: 'Variância em tabela com classes (ponto médio)',
    },
    {
      id: 't3-treino-frequencia-relativa',
      titulo: 'Só com as porcentagens',
      nivel: 'avancado',
      enunciado: t`Numa pesquisa sobre quantas vezes por semana as pessoas vão à academia, só foram divulgadas as frequências relativas:

| Vezes ($x_i$) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $fr_i$ | 10% | 30% | 30% | 20% | 10% |`,
      itens: [
        {
          rotulo: 'a) Média',
          resposta: { tipo: 'numero', valor: 1.9, tolerancia: 0.01, exibir: t`$\bar{x} = \sum x_i \cdot fr_i = 1{,}9$`, armadilhas: [{ valor: 2, explicacao: 'Você fez a média simples de 0, 1, 2, 3 e 4. Os valores têm pesos diferentes: multiplique cada um pela sua frequência relativa.' }] },
          porque: t`Com frequências relativas, $\bar{x} = \sum x_i \cdot fr_i$ (o total $\sum fr_i = 1$ já está no denominador).`,
        },
        {
          rotulo: 'b) Variância',
          resposta: {
            tipo: 'numero',
            valor: 1.29,
            tolerancia: 0.01,
            exibir: t`$s^2 = \sum x_i^2 fr_i - \bar{x}^2 = 4{,}9 - 3{,}61 = 1{,}29$`,
            armadilhas: [{ valor: 4.9, explicacao: t`Você parou em $\sum x_i^2 fr_i = 4{,}9$ e esqueceu de subtrair $\bar{x}^2$.` }],
          },
          porque: t`É a mesma fórmula da tabela, com $fr_i$ no lugar de $\frac{f_i}{n}$: $\sum x_i^2 fr_i = 0 + 0{,}3 + 1{,}2 + 1{,}8 + 1{,}6 = 4{,}9$.`,
        },
        { rotulo: 'c) Desvio padrão', resposta: { tipo: 'numero', valor: Math.sqrt(1.29), tolerancia: 0.01, exibir: t`$s = \sqrt{1{,}29} \approx 1{,}136$` }, porque: 'Raiz da variância.' },
        {
          rotulo: 'd) Se 50 pessoas responderam, quantas vão 2 vezes por semana?',
          resposta: { tipo: 'numero', valor: 15, tolerancia: 0, exibir: '$30\\% \\times 50 = 15$', armadilhas: [{ valor: 30, explicacao: 'Você usou 30 (a porcentagem) como número de pessoas. 30% de 50 pessoas são 15.' }] },
          porque: t`$f_i = fr_i \times n$.`,
        },
      ],
      dicas: [t`Escreva as porcentagens como decimais (0,1; 0,3...) e use $\bar{x} = \sum x_i fr_i$.`, t`$\sum x_i^2 fr_i = 0 \cdot 0{,}1 + 1 \cdot 0{,}3 + 4 \cdot 0{,}3 + 9 \cdot 0{,}2 + 16 \cdot 0{,}1$.`],
      solucao: t`Com $fr_i$ em decimal (0,1; 0,3; 0,3; 0,2; 0,1):

- $\bar{x} = 0 \cdot 0{,}1 + 1 \cdot 0{,}3 + 2 \cdot 0{,}3 + 3 \cdot 0{,}2 + 4 \cdot 0{,}1 = 0{,}3 + 0{,}6 + 0{,}6 + 0{,}4 = 1{,}9$.
- $\sum x_i^2 fr_i = 0{,}3 + 1{,}2 + 1{,}8 + 1{,}6 = 4{,}9$, então $s^2 = 4{,}9 - 1{,}9^2 = 4{,}9 - 3{,}61 = 1{,}29$.
- $s = \sqrt{1{,}29} \approx 1{,}136$.
- Com 50 pessoas: $0{,}3 \times 50 = 15$ vão duas vezes.

**A ideia.** Média e variância só dependem das **proporções**: a tabela de $fr_i$ basta, sem saber o $n$.`,
      metodo: 'Média e variância com frequência relativa',
    },
  ],

  // ---------------------------------------------------------------- Tópico 4
  4: [
    {
      id: 't4-treino-urna',
      titulo: 'Uma bola da urna',
      nivel: 'basico',
      enunciado: 'Uma urna tem 5 bolas vermelhas, 3 azuis e 2 verdes. Retira-se uma bola ao acaso.',
      itens: [
        { rotulo: 'a) Quantos elementos tem o espaço amostral?', resposta: { tipo: 'numero', valor: 10, tolerancia: 0, exibir: '$n(S) = 5 + 3 + 2 = 10$', armadilhas: [{ valor: 3, explicacao: 'Você contou as **cores**. Cada bola é um resultado possível: são 10 bolas.' }] }, porque: 'Cada uma das 10 bolas pode sair, com a mesma chance.' },
        { rotulo: 'b) P(azul)', resposta: { tipo: 'numero', valor: 0.3, tolerancia: 0.001, formato: 'decimal, fração ou %', exibir: t`$\frac{3}{10} = 0{,}3$`, armadilhas: [{ valor: 1 / 3, explicacao: 'Você dividiu por 3 cores, como se elas fossem igualmente prováveis. As cores têm quantidades diferentes: divida pelo total de bolas.' }] }, porque: t`$P(E) = \frac{n(E)}{n(S)} = \frac{3}{10}$.` },
        { rotulo: 'c) P(vermelha ou verde)', resposta: { tipo: 'numero', valor: 0.7, tolerancia: 0.001, formato: 'decimal, fração ou %', exibir: t`$\frac{5 + 2}{10} = 0{,}7$` }, porque: 'O evento tem 7 bolas favoráveis. É também o complementar de "azul": 1 − 0,3.' },
        { rotulo: 'd) P(amarela)', resposta: { tipo: 'numero', valor: 0, tolerancia: 0.0001, exibir: '$0$: evento impossível' }, porque: 'Não há bola amarela: o evento não tem nenhum elemento.' },
      ],
      dicas: ['Some as bolas para ter o total de resultados.', t`$P(E) = \frac{\text{casos favoráveis}}{\text{casos possíveis}}$.`],
      solucao: t`- $n(S) = 10$ bolas, todas com a mesma chance.
- $P(\text{azul}) = \frac{3}{10} = 0{,}3$.
- $P(\text{vermelha ou verde}) = \frac{5 + 2}{10} = 0{,}7$. Conferindo pelo complementar: $1 - P(\text{azul}) = 0{,}7$.
- $P(\text{amarela}) = \frac{0}{10} = 0$: evento impossível.`,
      metodo: 'Probabilidade clássica',
    },
    {
      id: 't4-treino-dois-dados',
      titulo: 'Somas e produtos de dois dados',
      nivel: 'intermediario',
      enunciado: 'Dois dados honestos são lançados.',
      itens: [
        {
          rotulo: 'a) P(soma = 8)',
          resposta: { tipo: 'numero', valor: 5 / 36, tolerancia: 0.001, formato: 'fração ou decimal', exibir: t`$\frac{5}{36} \approx 0{,}139$`, armadilhas: [{ valor: 1 / 11, explicacao: 'Você tratou as 11 somas (2 a 12) como igualmente prováveis. Elas não são: soma 8 acontece de 5 jeitos entre os 36 pares, soma 2 de um jeito só.' }] },
          porque: 'Os pares com soma 8 são (2,6), (3,5), (4,4), (5,3), (6,2): 5 dos 36.',
        },
        {
          rotulo: 'b) P(produto par)',
          resposta: { tipo: 'numero', valor: 0.75, tolerancia: 0.002, formato: 'fração ou decimal', exibir: t`$1 - \frac{9}{36} = \frac{27}{36} = 0{,}75$`, armadilhas: [{ valor: 0.25, explicacao: 'Esse é o caso de **os dois** serem pares. Para o produto ser par, basta **um** ser par: o produto só é ímpar se os dois forem ímpares.' }] },
          porque: t`O produto é ímpar só quando os dois dados são ímpares: $3 \times 3 = 9$ pares. Pelo complementar: $1 - \frac{9}{36}$.`,
        },
        {
          rotulo: 'c) P(os dois números iguais)',
          resposta: { tipo: 'numero', valor: 1 / 6, tolerancia: 0.001, formato: 'fração ou decimal', exibir: t`$\frac{6}{36} = \frac{1}{6}$`, armadilhas: [{ valor: 6 / 21, explicacao: 'Você contou 21 resultados, como se (2,5) e (5,2) fossem o mesmo. Os dados são distintos: são 36 pares ordenados.' }] },
          porque: 'Os pares iguais são (1,1), (2,2), ..., (6,6): 6 de 36.',
        },
      ],
      dicas: ['O espaço amostral tem $6 \\times 6 = 36$ pares ordenados, todos com a mesma chance.', 'Para o produto par, pense no contrário: quando o produto é ímpar?'],
      solucao: t`O espaço amostral tem $n(S) = 36$ pares (1º dado, 2º dado).

**a)** Soma 8: (2,6), (3,5), (4,4), (5,3), (6,2). $P = \frac{5}{36} \approx 0{,}139$.

**b)** Produto ímpar só com ímpar × ímpar: $3 \times 3 = 9$ pares. $P(\text{par}) = 1 - \frac{9}{36} = \frac{27}{36} = 0{,}75$.

**c)** Iguais: 6 pares. $P = \frac{6}{36} = \frac{1}{6}$.

**Erro clássico.** Contar somas (11) ou pares sem ordem (21) como se fossem igualmente prováveis. Só os 36 pares ordenados têm a mesma chance.`,
      metodo: 'Espaço amostral de dois dados',
    },
    {
      id: 't4-treino-1-a-30',
      titulo: 'Um número de 1 a 30',
      nivel: 'avancado',
      enunciado: 'Sorteia-se um número inteiro de 1 a 30. Sejam A = "o número é múltiplo de 3" e B = "o número é múltiplo de 5".',
      itens: [
        { rotulo: 'a) Quantos elementos tem A ∩ B?', resposta: { tipo: 'numero', valor: 2, tolerancia: 0, exibir: '{15, 30}: 2 elementos' }, porque: 'Múltiplo de 3 e de 5 ao mesmo tempo é múltiplo de 15: 15 e 30.' },
        {
          rotulo: 'b) P(A ∪ B)',
          resposta: { tipo: 'numero', valor: 14 / 30, tolerancia: 0.002, formato: 'fração ou decimal', exibir: t`$\frac{10 + 6 - 2}{30} = \frac{14}{30} \approx 0{,}467$`, armadilhas: [{ valor: 16 / 30, explicacao: 'Você somou 10 + 6 sem descontar o 15 e o 30, que estão nos dois eventos e foram contados duas vezes.' }] },
          porque: t`$n(A) = 10$, $n(B) = 6$ e $n(A \cap B) = 2$. A união conta cada número uma vez só: $10 + 6 - 2 = 14$.`,
        },
        {
          rotulo: 'c) P(não é múltiplo de 3 nem de 5)',
          resposta: { tipo: 'numero', valor: 16 / 30, tolerancia: 0.002, formato: 'fração ou decimal', exibir: t`$1 - \frac{14}{30} = \frac{16}{30} \approx 0{,}533$`, armadilhas: [{ valor: 14 / 30, explicacao: 'Você usou a união sem descontar a interseção (16) e depois o complementar. Corrija o item (b) primeiro: são 14 números em A ∪ B.' }] },
          porque: '"Nem A nem B" é o complementar de "A ou B".',
        },
      ],
      dicas: ['Liste: A = {3, 6, ..., 30} tem 10 elementos; B = {5, 10, ..., 30} tem 6.', 'Os números que estão em A e em B ao mesmo tempo foram contados duas vezes.'],
      solucao: t`- $A = \{3, 6, 9, \ldots, 30\}$: 10 elementos. $B = \{5, 10, 15, 20, 25, 30\}$: 6 elementos.
- $A \cap B = \{15, 30\}$: 2 elementos.
- $n(A \cup B) = 10 + 6 - 2 = 14$, então $P(A \cup B) = \frac{14}{30} \approx 0{,}467$.
- "Nem múltiplo de 3 nem de 5" é o complementar: $1 - \frac{14}{30} = \frac{16}{30} \approx 0{,}533$.

**Conferência por contagem direta.** Os 16 números que sobram são 1, 2, 4, 7, 8, 11, 13, 14, 16, 17, 19, 22, 23, 26, 28, 29.`,
      metodo: 'Eventos: união, interseção e complementar',
    },
  ],

  // ---------------------------------------------------------------- Tópico 5
  5: [
    {
      id: 't5-treino-senhas',
      titulo: 'Senhas de 4 dígitos',
      nivel: 'basico',
      enunciado: 'Uma senha bancária tem 4 dígitos, cada um de 0 a 9.',
      itens: [
        { rotulo: 'a) Quantas senhas existem, podendo repetir dígitos?', resposta: { tipo: 'numero', valor: 10000, tolerancia: 0, exibir: '$10 \\times 10 \\times 10 \\times 10 = 10\\,000$', armadilhas: [{ valor: 5040, explicacao: 'Esse é o número **sem** repetição. Aqui pode repetir: cada casa tem 10 opções.' }, { valor: 40, explicacao: 'Você somou (ou fez 10 × 4). Pelo princípio fundamental, as escolhas das 4 casas se **multiplicam**.' }] }, porque: 'Princípio fundamental: 4 etapas com 10 opções cada.' },
        { rotulo: 'b) E sem repetir dígitos?', resposta: { tipo: 'numero', valor: 5040, tolerancia: 0, exibir: t`$A_{10,4} = 10 \times 9 \times 8 \times 7 = 5040$`, armadilhas: [{ valor: 10000, explicacao: 'Esse é o número **com** repetição. Sem repetir, cada casa tem uma opção a menos que a anterior.' }] }, porque: 'A ordem importa (1234 ≠ 4321) e não pode repetir: arranjo.' },
        { rotulo: 'c) Sem repetir, quantas terminam em dígito par?', resposta: { tipo: 'numero', valor: 2520, tolerancia: 0, exibir: '$5 \\times 9 \\times 8 \\times 7 = 2520$', armadilhas: [{ valor: 5000, explicacao: 'Você deixou repetir nas outras casas (5 × 10 × 10 × 10). O item pede senhas **sem** repetição.' }] }, porque: 'Comece pela casa com restrição: o último dígito tem 5 opções (0, 2, 4, 6, 8). Sobram 9, 8 e 7 opções para as outras.' },
      ],
      dicas: ['Desenhe 4 tracinhos e escreva em cima quantas opções cada casa tem.', 'No item (c), comece pela casa que tem restrição (a última).'],
      solucao: t`**a)** $\underline{10} \times \underline{10} \times \underline{10} \times \underline{10} = 10\,000$.

**b)** $\underline{10} \times \underline{9} \times \underline{8} \times \underline{7} = 5040 = A_{10,4}$.

**c)** Último dígito par: 5 opções. Depois, 9, 8 e 7 opções para as outras casas: $5 \times 9 \times 8 \times 7 = 2520$.

**Dica de prova.** Sempre preencha primeiro a casa que tem restrição.`,
      metodo: 'Princípio fundamental da contagem e arranjo',
    },
    {
      id: 't5-treino-comissao',
      titulo: 'Uma comissão de 4 pessoas',
      nivel: 'intermediario',
      enunciado: 'Uma turma tem 10 homens e 8 mulheres. Vai-se formar uma comissão de 4 pessoas (sem cargos).',
      itens: [
        { rotulo: 'a) Quantas comissões são possíveis?', resposta: { tipo: 'numero', valor: 3060, tolerancia: 0, exibir: t`$C_{18,4} = 3060$` }, porque: 'Comissão sem cargos: {Ana, Bia, Caio, Davi} é a mesma em qualquer ordem. É combinação.' },
        { rotulo: 'b) Quantas têm exatamente 2 mulheres?', resposta: { tipo: 'numero', valor: 1260, tolerancia: 0, exibir: t`$C_{8,2} \cdot C_{10,2} = 28 \cdot 45 = 1260$`, armadilhas: [{ valor: 73, explicacao: t`Você somou $C_{8,2} + C_{10,2}$. Escolher as mulheres **e** escolher os homens são etapas que acontecem juntas: multiplique.` }] }, porque: 'Duas etapas: escolher 2 das 8 mulheres e 2 dos 10 homens. Pelo princípio fundamental, multiplica.' },
        {
          rotulo: 'c) Quantas têm pelo menos 1 mulher?',
          resposta: {
            tipo: 'numero',
            valor: 2850,
            tolerancia: 0,
            exibir: t`$C_{18,4} - C_{10,4} = 3060 - 210 = 2850$`,
            armadilhas: [
              { valor: 210, explicacao: 'Esse é o número de comissões **sem nenhuma** mulher (só homens). "Pelo menos uma" é o total menos esse número.' },
              { valor: 5440, explicacao: t`Você fez $C_{8,1} \cdot C_{17,3}$: escolher "uma mulher garantida" e completar com quaisquer 3. Isso conta a mesma comissão várias vezes (uma vez para cada mulher que ela tem).` },
            ],
          },
          porque: '"Pelo menos uma" é o contrário de "nenhuma": total de comissões menos as que só têm homens.',
        },
      ],
      dicas: [t`A ordem não importa: use $C_{n,p} = \frac{n!}{p!\,(n-p)!}$.`, 'Para "pelo menos uma", conte o contrário: comissões só de homens.'],
      solucao: t`**a)** $C_{18,4} = \frac{18 \times 17 \times 16 \times 15}{4!} = \frac{73\,440}{24} = 3060$.

**b)** $C_{8,2} \times C_{10,2} = 28 \times 45 = 1260$.

**c)** Comissões sem mulher: $C_{10,4} = 210$. Então pelo menos uma mulher: $3060 - 210 = 2850$.

**Por que não $8 \times C_{17,3}$.** A comissão {Ana, Bia, Caio, Davi} seria contada uma vez com "Ana garantida" e outra com "Bia garantida". O complementar evita essa contagem dupla.`,
      metodo: 'Combinação e complementar na contagem',
    },
    {
      id: 't5-treino-loteria',
      titulo: 'Uma loteria pequena',
      nivel: 'avancado',
      enunciado: 'Uma loteria sorteia 4 números distintos entre 1 e 20. Uma aposta simples marca 4 números.',
      itens: [
        { rotulo: 'a) Quantos resultados possíveis tem o sorteio?', resposta: { tipo: 'numero', valor: 4845, tolerancia: 0, exibir: t`$C_{20,4} = 4845$` }, porque: 'A ordem em que os números saem não importa para o resultado: combinação.' },
        { rotulo: 'b) P(acertar os 4 com uma aposta simples)', resposta: { tipo: 'numero', valor: 1 / 4845, tolerancia: 0.000005, formato: 'fração ou decimal', exibir: t`$\frac{1}{4845} \approx 0{,}000206$` }, porque: 'Só um dos 4845 resultados é o da aposta.' },
        {
          rotulo: 'c) P(acertar exatamente 3)',
          resposta: {
            tipo: 'numero',
            valor: 64 / 4845,
            tolerancia: 0.0003,
            formato: 'fração ou decimal',
            exibir: t`$\frac{C_{4,3} \cdot C_{16,1}}{4845} = \frac{64}{4845} \approx 0{,}0132$`,
            armadilhas: [
              { valor: 4 / 4845, explicacao: t`Você escolheu os 3 acertos ($C_{4,3} = 4$), mas esqueceu do 4º número sorteado, que tem de ser um dos **16** que você não marcou.` },
              { valor: 16 / 4845, explicacao: t`Você contou o número errado (16 opções), mas esqueceu de escolher quais 3 dos seus 4 números foram sorteados ($C_{4,3} = 4$).` },
            ],
          },
          porque: 'Os resultados com exatamente 3 acertos têm 3 dos seus 4 números e 1 dos 16 que você não marcou.',
        },
        {
          rotulo: 'd) Uma aposta de 6 números concorre com quantas quadras?',
          resposta: { tipo: 'numero', valor: 15, tolerancia: 0, exibir: t`$C_{6,4} = 15$`, armadilhas: [{ valor: 360, explicacao: 'Você usou arranjo. Uma quadra é um conjunto de 4 números, sem ordem: combinação.' }] },
          porque: 'Cada grupo de 4 dos 6 números marcados é uma quadra diferente.',
        },
      ],
      dicas: [t`$C_{20,4} = \frac{20 \times 19 \times 18 \times 17}{4!}$.`, 'Para exatamente 3: escolha quais 3 dos seus números saíram, e qual número de fora completou o sorteio.'],
      solucao: t`**a)** $C_{20,4} = \frac{20 \times 19 \times 18 \times 17}{24} = \frac{116\,280}{24} = 4845$.

**b)** $\frac{1}{4845} \approx 0{,}000206$ (cerca de 1 em 5 mil).

**c)** Escolher os 3 acertos entre os seus 4: $C_{4,3} = 4$. Escolher o 4º sorteado entre os 16 que você não marcou: $C_{16,1} = 16$. Casos favoráveis: $4 \times 16 = 64$.
$$P = \frac{64}{4845} \approx 0{,}0132$$

**d)** $C_{6,4} = 15$ quadras: a chance de acertar é $\frac{15}{4845} \approx 0{,}0031$, 15 vezes a da aposta simples (e a aposta custa 15 vezes mais).`,
      metodo: 'Combinação em probabilidade',
    },
  ],

  // ---------------------------------------------------------------- Tópico 6
  6: [
    {
      id: 't6-treino-duas-pecas',
      titulo: 'Duas peças de um lote grande',
      nivel: 'basico',
      enunciado: t`Numa linha de produção, cada peça sai com defeito com probabilidade $0{,}05$, de forma independente das outras. Escolhem-se 2 peças.`,
      itens: [
        { rotulo: 'a) P(as duas sem defeito)', resposta: { tipo: 'numero', valor: 0.9025, tolerancia: 0.001, formato: 'decimal ou %', exibir: t`$0{,}95 \times 0{,}95 = 0{,}9025$`, armadilhas: [{ valor: 0.9, explicacao: t`Você fez $1 - 0{,}05 - 0{,}05$. "A 1ª boa **e** a 2ª boa" é produto de independentes: $0{,}95 \times 0{,}95$.` }] }, porque: '"E" entre eventos independentes: multiplica.' },
        {
          rotulo: 'b) P(pelo menos uma com defeito)',
          resposta: { tipo: 'numero', valor: 0.0975, tolerancia: 0.001, formato: 'decimal ou %', exibir: t`$1 - 0{,}9025 = 0{,}0975$`, armadilhas: [{ valor: 0.1, explicacao: t`Você somou $0{,}05 + 0{,}05$. Isso conta duas vezes o caso em que **as duas** têm defeito. Pelo complementar: $1 - P(\text{nenhuma})$.` }, { valor: 0.0025, explicacao: 'Esse é o caso de **as duas** terem defeito. "Pelo menos uma" inclui também os casos com uma só.' }] },
          porque: '"Pelo menos uma" é o contrário de "nenhuma": 1 − P(as duas boas).',
        },
        { rotulo: 'c) P(exatamente uma com defeito)', resposta: { tipo: 'numero', valor: 0.095, tolerancia: 0.001, formato: 'decimal ou %', exibir: t`$2 \times 0{,}05 \times 0{,}95 = 0{,}095$`, armadilhas: [{ valor: 0.0475, explicacao: 'Esse é o valor de uma ordem só (defeito na 1ª, boa na 2ª). O defeito pode estar em qualquer uma das duas: são 2 casos.' }] }, porque: 'Dois casos que se excluem: (defeito, boa) ou (boa, defeito). Cada um vale 0,05 × 0,95; somam-se.' },
      ],
      dicas: ['P(boa) = 0,95.', 'Para "pelo menos uma", use o complementar.'],
      solucao: t`- $P(\text{as duas boas}) = 0{,}95 \times 0{,}95 = 0{,}9025$.
- $P(\text{pelo menos uma com defeito}) = 1 - 0{,}9025 = 0{,}0975$.
- $P(\text{exatamente uma}) = P(D, B) + P(B, D) = 2 \times 0{,}05 \times 0{,}95 = 0{,}095$.

**Conferência.** As três possibilidades somam 1: $0{,}9025 + 0{,}095 + 0{,}0025 = 1$, em que $0{,}0025 = 0{,}05^2$ é a chance das duas com defeito.`,
      metodo: 'Regra do produto e complementar',
    },
    {
      id: 't6-treino-sem-reposicao',
      titulo: 'Duas bolas, sem reposição',
      nivel: 'intermediario',
      enunciado: 'Uma urna tem 4 bolas brancas e 6 pretas. Retiram-se 2 bolas, uma depois da outra, **sem reposição**.',
      itens: [
        { rotulo: 'a) P(as duas brancas)', resposta: { tipo: 'numero', valor: 12 / 90, tolerancia: 0.001, formato: 'fração ou decimal', exibir: t`$\frac{4}{10} \cdot \frac{3}{9} = \frac{12}{90} \approx 0{,}133$`, armadilhas: [{ valor: 0.16, explicacao: t`Você fez $\frac{4}{10} \cdot \frac{4}{10}$, como se houvesse reposição. Sem reposição, depois de uma branca sobram 3 brancas em 9 bolas.` }] }, porque: 'Na 2ª retirada a urna tem uma bola a menos (e uma branca a menos).' },
        {
          rotulo: 'b) P(uma de cada cor)',
          resposta: {
            tipo: 'numero',
            valor: 48 / 90,
            tolerancia: 0.002,
            formato: 'fração ou decimal',
            exibir: t`$2 \cdot \frac{4}{10} \cdot \frac{6}{9} = \frac{48}{90} \approx 0{,}533$`,
            armadilhas: [{ valor: 24 / 90, explicacao: 'Esse é o valor de uma ordem só (branca e depois preta). Também pode sair preta e depois branca: são 2 casos.' }, { valor: 0.48, explicacao: 'Você calculou como se houvesse reposição (4/10 · 6/10, duas ordens). Na 2ª retirada são 9 bolas.' }],
          },
          porque: 'Os casos (B, P) e (P, B) se excluem e valem o mesmo: 4/10 · 6/9 e 6/10 · 4/9.',
        },
        {
          rotulo: 'c) P(a 2ª bola é branca)',
          resposta: {
            tipo: 'numero',
            valor: 0.4,
            tolerancia: 0.002,
            formato: 'fração ou decimal',
            exibir: t`$\frac{4}{10} \cdot \frac{3}{9} + \frac{6}{10} \cdot \frac{4}{9} = \frac{36}{90} = 0{,}4$`,
            armadilhas: [
              { valor: 3 / 9, explicacao: 'Você supôs que a 1ª foi branca. Ninguém disse a cor da 1ª: some os dois casos (1ª branca ou 1ª preta).' },
              { valor: 4 / 9, explicacao: 'Você supôs que a 1ª foi preta. Ninguém disse a cor da 1ª: some os dois casos (1ª branca ou 1ª preta).' },
            ],
          },
          porque: 'Sem saber a 1ª bola, a 2ª tem a mesma chance de ser branca que a 1ª: 4/10. As duas posições são simétricas.',
        },
      ],
      dicas: ['Desenhe a árvore: 1ª bola (B ou P), depois a 2ª, com as frações já atualizadas.', 'No item (c), a 2ª branca pode vir depois de uma branca ou de uma preta.'],
      solucao: t`**a)** $P(B_1 \text{ e } B_2) = \frac{4}{10} \cdot \frac{3}{9} = \frac{12}{90} \approx 0{,}133$.

**b)** $P(B, P) + P(P, B) = \frac{4}{10} \cdot \frac{6}{9} + \frac{6}{10} \cdot \frac{4}{9} = \frac{24}{90} + \frac{24}{90} = \frac{48}{90} \approx 0{,}533$.

**c)** $P(B_2) = P(B, B) + P(P, B) = \frac{12}{90} + \frac{24}{90} = \frac{36}{90} = 0{,}4$.

**O resultado que surpreende.** A chance de a 2ª ser branca é a mesma da 1ª (4/10). Retirar sem reposição muda as probabilidades **condicionais**, mas, sem saber o que saiu antes, cada posição é igualmente provável de ter qualquer bola.`,
      metodo: 'Regra do produto sem reposição (árvore)',
    },
    {
      id: 't6-treino-tabela',
      titulo: 'Estudo e aprovação',
      nivel: 'avancado',
      enunciado: t`Num curso com 200 alunos, registrou-se quem estudou toda semana e quem foi aprovado:

| | Aprovado | Reprovado | Total |
|---|---|---|---|
| Estudou toda semana | 90 | 30 | 120 |
| Não estudou | 40 | 40 | 80 |
| **Total** | 130 | 70 | 200 |

Escolhe-se um aluno ao acaso.`,
      itens: [
        { rotulo: 'a) P(aprovado)', resposta: { tipo: 'numero', valor: 0.65, tolerancia: 0.002, formato: 'decimal ou %', exibir: t`$\frac{130}{200} = 0{,}65$` }, porque: 'Total de aprovados sobre o total de alunos.' },
        {
          rotulo: 'b) P(aprovado | estudou)',
          resposta: { tipo: 'numero', valor: 0.75, tolerancia: 0.002, formato: 'decimal ou %', exibir: t`$\frac{90}{120} = 0{,}75$`, armadilhas: [{ valor: 0.45, explicacao: 'Essa é P(aprovado **e** estudou) entre os 200 alunos. "Sabendo que estudou" restringe o grupo aos 120 que estudaram.' }, { valor: 90 / 130, explicacao: 'Você dividiu pelos aprovados: isso é P(estudou | aprovado). Aqui a condição é "estudou": divida por 120.' }] },
          porque: 'A condição "estudou" troca o universo: só os 120 que estudaram contam.',
        },
        {
          rotulo: 'c) P(estudou | aprovado)',
          resposta: { tipo: 'numero', valor: 90 / 130, tolerancia: 0.002, formato: 'decimal ou %', exibir: t`$\frac{90}{130} \approx 0{,}692$`, armadilhas: [{ valor: 0.75, explicacao: 'Você dividiu pelos que estudaram: isso é P(aprovado | estudou). Aqui a condição é "aprovado": divida por 130.' }, { valor: 0.6, explicacao: 'Essa é P(estudou) entre todos. A pergunta é só entre os aprovados.' }] },
          porque: 'Agora o universo são os 130 aprovados; destes, 90 estudaram.',
        },
        {
          rotulo: 'd) Estudar e ser aprovado são eventos independentes?',
          resposta: {
            tipo: 'opcao',
            opcoes: ['Sim, porque P(A ∩ E) = P(A) · P(E)', 'Não, porque P(aprovado | estudou) = 0,75 é diferente de P(aprovado) = 0,65', 'Sim, porque os dois eventos podem acontecer juntos', 'Não dá para saber sem mais dados'],
            correta: 1,
            porQueNao: {
              0: 'Confira: P(A) · P(E) = 0,65 × 0,6 = 0,39, mas P(A ∩ E) = 90/200 = 0,45. Os valores são diferentes.',
              2: 'Poder acontecer junto quer dizer que **não são mutuamente exclusivos**. Independência é outra coisa: saber um não muda a chance do outro.',
              3: 'A tabela tem tudo o que é preciso: compare P(A | E) com P(A), ou P(A ∩ E) com P(A) · P(E).',
            },
          },
          porque: 'Saber que o aluno estudou aumenta a chance de aprovação (de 0,65 para 0,75): os eventos dependem um do outro.',
        },
      ],
      dicas: ['Na condicional, o denominador é o total do grupo da condição (a linha ou a coluna).', 'Independência: P(A | E) = P(A), ou, o que dá no mesmo, P(A ∩ E) = P(A) · P(E).'],
      solucao: t`**a)** $P(A) = \frac{130}{200} = 0{,}65$.

**b)** $P(A \mid E) = \frac{P(A \cap E)}{P(E)} = \frac{90/200}{120/200} = \frac{90}{120} = 0{,}75$.

**c)** $P(E \mid A) = \frac{90}{130} \approx 0{,}692$. Note que $P(A \mid E) \neq P(E \mid A)$: a ordem da condição importa.

**d)** $P(A \mid E) = 0{,}75 \neq P(A) = 0{,}65$, então **não** são independentes. Pela outra forma: $P(A) \cdot P(E) = 0{,}65 \times 0{,}6 = 0{,}39 \neq 0{,}45 = P(A \cap E)$.`,
      metodo: 'Probabilidade condicional e independência em tabela',
    },
  ],

  // ---------------------------------------------------------------- Tópico 7
  7: [
    {
      id: 't7-treino-jogo',
      titulo: 'O jogo do dado é justo?',
      nivel: 'basico',
      enunciado: 'Num jogo, você lança um dado honesto. Se sair 6, ganha 10 reais; se sair qualquer outro número, perde 2 reais. Seja X o seu ganho em reais.',
      itens: [
        {
          rotulo: 'a) E(X), em reais',
          resposta: {
            tipo: 'numero',
            valor: 0,
            tolerancia: 0.005,
            exibir: t`$10 \cdot \frac{1}{6} + (-2) \cdot \frac{5}{6} = 0$`,
            armadilhas: [
              { valor: 4, explicacao: 'Você fez a média simples de 10 e −2. Os dois valores não têm a mesma chance: perder acontece 5 vezes mais.' },
              { valor: 8, explicacao: 'Você fez 10 − 2, sem pesar pelas probabilidades. O valor esperado é $\\sum x \\cdot P(x)$.' },
              { valor: 10 / 6, explicacao: 'Você só contou o ganho. A perda de 2 reais, com probabilidade 5/6, entra com sinal negativo.' },
            ],
          },
          porque: t`$E(X) = \sum x \cdot P(x)$: o ganho de 10 pesa $\frac{1}{6}$ e a perda de 2 pesa $\frac{5}{6}$, e os dois se anulam.`,
        },
        {
          rotulo: 'b) O jogo é...',
          resposta: { tipo: 'opcao', opcoes: ['favorável a você', 'justo', 'desfavorável a você', 'impossível de avaliar sem jogar'], correta: 1, porQueNao: { 0: 'Para ser favorável, E(X) teria de ser positivo.', 2: 'Para ser desfavorável, E(X) teria de ser negativo.', 3: 'O valor esperado responde isso sem jogar: é o ganho médio no longo prazo.' } },
          porque: 'E(X) = 0: no longo prazo, você não ganha nem perde. É a definição de jogo justo.',
        },
        {
          rotulo: 'c) Desvio padrão de X',
          resposta: { tipo: 'numero', valor: Math.sqrt(20), tolerancia: 0.01, exibir: t`$\sigma = \sqrt{\frac{100}{6} + \frac{4 \cdot 5}{6} - 0^2} = \sqrt{20} \approx 4{,}47$`, armadilhas: [{ valor: 20, explicacao: 'Essa é a variância. O desvio padrão é a raiz.' }] },
          porque: t`$\sigma^2 = \sum x^2 P(x) - \mu^2 = 100 \cdot \frac{1}{6} + 4 \cdot \frac{5}{6} - 0 = 20$.`,
        },
      ],
      dicas: ['Monte a tabela: x = 10 com P = 1/6; x = −2 com P = 5/6.', t`$E(X) = \sum x \cdot P(x)$ e $\sigma^2 = \sum x^2 P(x) - \mu^2$.`],
      solucao: t`| $x$ | $P(x)$ | $x \cdot P(x)$ | $x^2 \cdot P(x)$ |
|---|---|---|---|
| 10 | 1/6 | 10/6 | 100/6 |
| −2 | 5/6 | −10/6 | 20/6 |
| **Total** | 1 | **0** | **120/6 = 20** |

- $E(X) = 0$: jogo **justo**.
- $\sigma^2 = 20 - 0^2 = 20$ e $\sigma = \sqrt{20} \approx 4{,}47$ reais.

**Interpretação.** Em média você não ganha nada, mas cada rodada oscila bastante (cerca de 4,5 reais).`,
      metodo: 'Valor esperado e jogo justo',
    },
    {
      id: 't7-treino-defeitos',
      titulo: 'Defeitos por peça',
      nivel: 'intermediario',
      enunciado: t`O número $X$ de defeitos numa peça tem a distribuição:

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $P(x)$ | 0,50 | 0,30 | 0,15 | 0,05 |`,
      itens: [
        { rotulo: 'a) P(X ≤ 1)', resposta: { tipo: 'numero', valor: 0.8, tolerancia: 0.002, formato: 'decimal', exibir: t`$0{,}50 + 0{,}30 = 0{,}80$`, armadilhas: [{ valor: 0.3, explicacao: 'Esse é P(X = 1). "No máximo 1" inclui também o X = 0.' }] }, porque: '"X ≤ 1" quer dizer 0 ou 1 defeito: soma as duas probabilidades (é a FDA em x = 1).' },
        { rotulo: 'b) P(X ≥ 2)', resposta: { tipo: 'numero', valor: 0.2, tolerancia: 0.002, formato: 'decimal', exibir: t`$1 - 0{,}80 = 0{,}20$`, armadilhas: [{ valor: 0.15, explicacao: 'Esse é P(X = 2). "Pelo menos 2" inclui também o X = 3.' }] }, porque: '"X ≥ 2" é o complementar de "X ≤ 1".' },
        { rotulo: 'c) Média μ', resposta: { tipo: 'numero', valor: 0.75, tolerancia: 0.002, exibir: t`$0 + 0{,}30 + 0{,}30 + 0{,}15 = 0{,}75$`, armadilhas: [{ valor: 1.5, explicacao: 'Essa é a média simples de 0, 1, 2 e 3. Os valores têm pesos diferentes: $\\mu = \\sum x \\cdot P(x)$.' }] }, porque: t`$\mu = \sum x \cdot P(x)$.` },
        {
          rotulo: 'd) Variância σ²',
          resposta: { tipo: 'numero', valor: 0.7875, tolerancia: 0.003, exibir: t`$1{,}35 - 0{,}75^2 = 0{,}7875$`, armadilhas: [{ valor: 1.35, explicacao: t`Esse é $\sum x^2 P(x)$. Falta subtrair $\mu^2$.` }, { valor: 0.6, explicacao: t`Você subtraiu $\mu$ em vez de $\mu^2$: $1{,}35 - 0{,}75$.` }] },
          porque: t`$\sum x^2 P(x) = 0 + 0{,}30 + 0{,}60 + 0{,}45 = 1{,}35$; $\sigma^2 = 1{,}35 - 0{,}5625$.`,
        },
      ],
      dicas: ['"No máximo" e "pelo menos" somam várias linhas da tabela.', t`Colunas $x \cdot P(x)$ e $x^2 \cdot P(x)$: some cada uma.`],
      solucao: t`**a)** $P(X \leq 1) = P(0) + P(1) = 0{,}80$.

**b)** $P(X \geq 2) = 1 - P(X \leq 1) = 0{,}20$ (ou $0{,}15 + 0{,}05$).

**c)** $\mu = 0 \cdot 0{,}5 + 1 \cdot 0{,}3 + 2 \cdot 0{,}15 + 3 \cdot 0{,}05 = 0{,}75$ defeito por peça.

**d)** $\sum x^2 P(x) = 0 + 0{,}3 + 0{,}6 + 0{,}45 = 1{,}35$, então $\sigma^2 = 1{,}35 - 0{,}75^2 = 1{,}35 - 0{,}5625 = 0{,}7875$.`,
      metodo: 'Distribuição de probabilidade: acumulada, média e variância',
    },
    {
      id: 't7-treino-seguro',
      titulo: 'Quanto cobra uma seguradora?',
      nivel: 'avancado',
      enunciado: 'Uma seguradora vende uma apólice anual por 500 reais. Num ano, ela paga 20 000 reais ao cliente com probabilidade 0,01 (sinistro grave), 5 000 reais com probabilidade 0,04 (sinistro leve) e nada com probabilidade 0,95.',
      itens: [
        {
          rotulo: 'a) Valor esperado do que a seguradora paga por apólice, em reais',
          resposta: {
            tipo: 'numero',
            valor: 400,
            tolerancia: 0.5,
            exibir: t`$20\,000 \cdot 0{,}01 + 5000 \cdot 0{,}04 + 0 \cdot 0{,}95 = 400$`,
            armadilhas: [{ valor: 25000 / 3, explicacao: 'Você fez a média simples de 20 000, 5 000 e 0. Os três casos têm probabilidades muito diferentes: pese cada valor pela sua.' }],
          },
          porque: t`$E = \sum x \cdot P(x)$: o sinistro grave contribui 200 e o leve, 200.`,
        },
        {
          rotulo: 'b) Lucro esperado da seguradora por apólice, em reais',
          resposta: { tipo: 'numero', valor: 100, tolerancia: 0.5, exibir: '$500 - 400 = 100$', armadilhas: [{ valor: 400, explicacao: 'Esse é o que ela **paga** em média. O lucro é o que ela recebe (500) menos o que paga.' }, { valor: 900, explicacao: 'Você somou o preço ao pagamento. O pagamento ao cliente é saída de dinheiro: subtraia.' }] },
          porque: 'Ela recebe 500 com certeza e paga, em média, 400.',
        },
        {
          rotulo: 'c) Lucro esperado com 1000 apólices, em reais',
          resposta: { tipo: 'numero', valor: 100000, tolerancia: 1, exibir: '$1000 \\times 100 = 100\\,000$' },
          porque: 'O valor esperado se soma: cada apólice contribui, em média, 100 reais.',
        },
        {
          rotulo: 'd) Preço mínimo da apólice para a seguradora não ter prejuízo esperado, em reais',
          resposta: { tipo: 'numero', valor: 400, tolerancia: 0.5, exibir: '400 reais (lucro esperado zero)' },
          porque: 'Com preço igual ao pagamento esperado, o lucro esperado é zero: é o "jogo justo" para a seguradora.',
        },
      ],
      dicas: ['Monte a tabela do pagamento: 20 000 (0,01), 5 000 (0,04), 0 (0,95).', 'Lucro = preço − pagamento. O valor esperado de uma diferença é a diferença dos valores esperados.'],
      solucao: t`**a)** $E(\text{pagamento}) = 20\,000 \times 0{,}01 + 5000 \times 0{,}04 + 0 \times 0{,}95 = 200 + 200 + 0 = 400$ reais.

**b)** $E(\text{lucro}) = 500 - 400 = 100$ reais por apólice.

**c)** Com 1000 apólices: $1000 \times 100 = 100\,000$ reais esperados.

**d)** O preço que zera o lucro esperado é 400 reais. Abaixo disso, a seguradora perde dinheiro em média; o que ela cobra acima (aqui, 100) paga os custos e o lucro.

**A ideia.** O valor esperado é o "preço justo" de um risco: é assim que seguros e loterias são calculados.`,
      metodo: 'Valor esperado em decisões',
    },
  ],

  // ---------------------------------------------------------------- Tópico 8
  8: [
    {
      id: 't8-treino-chute',
      titulo: 'Chutando uma prova',
      nivel: 'basico',
      enunciado: 'Uma prova tem 5 questões de múltipla escolha, com 4 alternativas cada. Um aluno chuta todas. Seja X o número de acertos.',
      itens: [
        {
          rotulo: 'a) P(X = 0)',
          resposta: { tipo: 'numero', valor: 0.75 ** 5, tolerancia: 0.0005, exibir: t`$0{,}75^5 \approx 0{,}2373$`, armadilhas: [{ valor: 0.25 ** 5, explicacao: t`Você usou $p$ no lugar de $q$: $0{,}25^5$ é a chance de acertar **todas**. Zero acertos é errar as 5: $0{,}75^5$.` }] },
          porque: t`Errar uma questão tem probabilidade $q = 0{,}75$; errar as 5, de forma independente, é $0{,}75^5$.`,
        },
        {
          rotulo: 'b) P(X = 2)',
          resposta: { tipo: 'numero', valor: 10 * 0.25 ** 2 * 0.75 ** 3, tolerancia: 0.0005, exibir: t`$C_{5,2} \cdot 0{,}25^2 \cdot 0{,}75^3 = 10 \cdot 0{,}0625 \cdot 0{,}4219 \approx 0{,}2637$`, armadilhas: [{ valor: 0.25 ** 2 * 0.75 ** 3, explicacao: SEM_COEFICIENTE }, { valor: 10 * 0.75 ** 2 * 0.25 ** 3, explicacao: EXPOENTES_TROCADOS }] },
          porque: t`Os 2 acertos podem estar em $C_{5,2} = 10$ pares de posições; cada sequência vale $0{,}25^2 \cdot 0{,}75^3$.`,
        },
        { rotulo: 'c) Número esperado de acertos', resposta: { tipo: 'numero', valor: 1.25, tolerancia: 0.005, exibir: t`$\mu = np = 5 \cdot 0{,}25 = 1{,}25$` }, porque: t`Na binomial, $\mu = np$.` },
      ],
      dicas: ['n = 5, p = 0,25 (acertar no chute), q = 0,75.', t`$P(x) = \frac{n!}{(n-x)!\,x!}\, p^x\, q^{n-x}$.`],
      solucao: t`**Por que binomial.** 5 questões (n fixo), cada uma certa ou errada, $p = 0{,}25$ em todas, chutes independentes.

**a)** $P(0) = \frac{5!}{5!\,0!} \cdot 0{,}25^0 \cdot 0{,}75^5 \approx 0{,}2373$.

**b)** $P(2) = \frac{5!}{3!\,2!} \cdot 0{,}25^2 \cdot 0{,}75^3 = 10 \times 0{,}0625 \times 0{,}421875 \approx 0{,}2637$.

**c)** $\mu = 5 \times 0{,}25 = 1{,}25$ acerto.

**Interpretação.** Chutando, o mais comum é acertar 1 ou 2; zerar a prova acontece em quase 1 de cada 4 vezes.`,
      metodo: 'Binomial',
    },
    {
      id: 't8-treino-lampadas',
      titulo: 'Uma caixa de lâmpadas',
      nivel: 'intermediario',
      enunciado: 'Numa fábrica, 10% das lâmpadas saem com defeito, independentemente umas das outras. Uma caixa tem 6 lâmpadas. Seja X o número de lâmpadas com defeito na caixa.',
      itens: [
        { rotulo: 'a) P(nenhuma com defeito)', resposta: { tipo: 'numero', valor: 0.9 ** 6, tolerancia: 0.0005, exibir: t`$0{,}9^6 \approx 0{,}5314$` }, porque: t`As 6 têm de ser boas: $0{,}9^6$.` },
        {
          rotulo: 'b) P(pelo menos uma com defeito)',
          resposta: { tipo: 'numero', valor: 1 - 0.9 ** 6, tolerancia: 0.0005, exibir: t`$1 - 0{,}9^6 \approx 0{,}4686$`, armadilhas: [{ valor: 6 * 0.1 * 0.9 ** 5, explicacao: 'Esse é P(X = 1), exatamente uma. "Pelo menos uma" inclui 1, 2, ..., 6: use o complementar de "nenhuma".' }, { valor: 0.6, explicacao: 'Você somou 0,1 seis vezes. Isso conta várias vezes as caixas com mais de uma defeituosa. Use $1 - P(0)$.' }] },
          porque: '"Pelo menos uma" é o complementar de "nenhuma".',
        },
        {
          rotulo: 'c) P(no máximo uma com defeito)',
          resposta: { tipo: 'numero', valor: 0.9 ** 6 + 6 * 0.1 * 0.9 ** 5, tolerancia: 0.0005, exibir: t`$0{,}5314 + 6 \cdot 0{,}1 \cdot 0{,}9^5 \approx 0{,}8857$`, armadilhas: [{ valor: 6 * 0.1 * 0.9 ** 5, explicacao: 'Esse é só P(X = 1). "No máximo uma" é 0 **ou** 1: some P(0) + P(1).' }, { valor: 0.9 ** 6, explicacao: 'Esse é só P(X = 0). "No máximo uma" é 0 **ou** 1: some P(0) + P(1).' }] },
          porque: '"No máximo uma" é X = 0 ou X = 1: duas parcelas da binomial.',
        },
        { rotulo: 'd) Desvio padrão σ', resposta: { tipo: 'numero', valor: Math.sqrt(0.54), tolerancia: 0.002, exibir: t`$\sqrt{6 \cdot 0{,}1 \cdot 0{,}9} = \sqrt{0{,}54} \approx 0{,}735$`, armadilhas: [{ valor: 0.54, explicacao: 'Essa é a variância npq. O desvio padrão é a raiz.' }] }, porque: t`Na binomial, $\sigma = \sqrt{npq}$.` },
      ],
      dicas: ['n = 6, p = 0,1 (sucesso = lâmpada com defeito), q = 0,9.', t`$P(1) = 6 \cdot 0{,}1 \cdot 0{,}9^5$.`],
      solucao: t`**Dados.** $n = 6$, $p = 0{,}1$, $q = 0{,}9$.

**a)** $P(0) = 0{,}9^6 \approx 0{,}5314$.

**b)** $P(X \geq 1) = 1 - P(0) \approx 1 - 0{,}5314 = 0{,}4686$.

**c)** $P(1) = \frac{6!}{5!\,1!} \cdot 0{,}1 \cdot 0{,}9^5 = 6 \times 0{,}1 \times 0{,}59049 \approx 0{,}3543$, então $P(X \leq 1) = 0{,}5314 + 0{,}3543 \approx 0{,}8857$.

**d)** $\sigma = \sqrt{6 \times 0{,}1 \times 0{,}9} = \sqrt{0{,}54} \approx 0{,}735$.

**Interpretação.** Quase metade das caixas tem pelo menos uma lâmpada com defeito, embora só 10% das lâmpadas sejam defeituosas.`,
      metodo: 'Binomial: "pelo menos" e "no máximo"',
    },
    {
      id: 't8-treino-atirador',
      titulo: 'O atirador e o número de tiros',
      nivel: 'avancado',
      enunciado: 'Um atirador acerta o alvo com probabilidade 0,7 em cada tiro, de forma independente. Ele dá 4 tiros. Seja X o número de acertos.',
      itens: [
        { rotulo: 'a) P(X = 3)', resposta: { tipo: 'numero', valor: 4 * 0.7 ** 3 * 0.3, tolerancia: 0.0005, exibir: t`$4 \cdot 0{,}7^3 \cdot 0{,}3 = 0{,}4116$`, armadilhas: [{ valor: 0.7 ** 3 * 0.3, explicacao: SEM_COEFICIENTE }, { valor: 4 * 0.3 ** 3 * 0.7, explicacao: EXPOENTES_TROCADOS }] }, porque: t`O tiro errado pode ser qualquer um dos 4: $C_{4,3} = 4$ sequências, cada uma com $0{,}7^3 \cdot 0{,}3$.` },
        {
          rotulo: 'b) P(X ≥ 3)',
          resposta: { tipo: 'numero', valor: 4 * 0.7 ** 3 * 0.3 + 0.7 ** 4, tolerancia: 0.0005, exibir: t`$0{,}4116 + 0{,}7^4 = 0{,}4116 + 0{,}2401 = 0{,}6517$`, armadilhas: [{ valor: 4 * 0.7 ** 3 * 0.3, explicacao: 'Esse é só P(X = 3). "Pelo menos 3" é 3 **ou** 4 acertos.' }, { valor: 0.7 ** 4, explicacao: 'Esse é só P(X = 4). "Pelo menos 3" é 3 **ou** 4 acertos.' }] },
          porque: '"Pelo menos 3" em 4 tiros é X = 3 ou X = 4.',
        },
        { rotulo: 'c) Variância de X', resposta: { tipo: 'numero', valor: 0.84, tolerancia: 0.002, exibir: t`$npq = 4 \cdot 0{,}7 \cdot 0{,}3 = 0{,}84$`, armadilhas: [{ valor: Math.sqrt(0.84), explicacao: 'Esse é o desvio padrão. A variância é npq, sem raiz.' }] }, porque: t`Na binomial, $\sigma^2 = npq$.` },
        {
          rotulo: 'd) Quantos tiros, no mínimo, para a chance de acertar pelo menos um passar de 99%?',
          resposta: { tipo: 'numero', valor: 4, tolerancia: 0, exibir: t`$1 - 0{,}3^4 = 0{,}9919 > 0{,}99$ (com 3 tiros, $0{,}973$)`, armadilhas: [{ valor: 3, explicacao: t`Com 3 tiros, $1 - 0{,}3^3 = 1 - 0{,}027 = 0{,}973$, que ainda não passa de 99%.` }] },
          porque: t`$P(\text{pelo menos um}) = 1 - 0{,}3^n$. Precisa de $0{,}3^n < 0{,}01$: $0{,}3^3 = 0{,}027$ não basta, $0{,}3^4 = 0{,}0081$ basta.`,
        },
      ],
      dicas: ['n = 4, p = 0,7, q = 0,3.', t`Para (d), "pelo menos um acerto" em $n$ tiros é $1 - 0{,}3^n$. Teste n = 2, 3, 4...`],
      solucao: t`**a)** $P(3) = \frac{4!}{1!\,3!} \cdot 0{,}7^3 \cdot 0{,}3 = 4 \times 0{,}343 \times 0{,}3 = 0{,}4116$.

**b)** $P(4) = 0{,}7^4 = 0{,}2401$. Então $P(X \geq 3) = 0{,}4116 + 0{,}2401 = 0{,}6517$.

**c)** $\sigma^2 = npq = 4 \times 0{,}7 \times 0{,}3 = 0{,}84$.

**d)** Com $n$ tiros, $P(\text{pelo menos um}) = 1 - 0{,}3^n$:

| $n$ | $0{,}3^n$ | $1 - 0{,}3^n$ |
|---|---|---|
| 2 | 0,09 | 0,91 |
| 3 | 0,027 | 0,973 |
| 4 | 0,0081 | 0,9919 |

São necessários **4 tiros**.`,
      metodo: 'Binomial e complementar',
    },
  ],
}
