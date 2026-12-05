import type { Dia, Termo } from '../../../tipos.ts'
import licao from '../licoes/topico-01.md?raw'

const t = String.raw

export const topico01: Dia = {
  numero: 1,
  titulo: 'Tabelas, média e separatrizes',
  resumo: 'A tabela de frequências que serve de base para tudo, a média em tabela, a mediana e os quartis com classes.',
  assunto: 'Estatística descritiva',
  prioridade: 'importante',
  intro: [
    'Este tópico é revisão do primeiro bimestre, mas não está aqui por enfeite: a questão 2 da Parte 2 da lista pede a mediana e o primeiro quartil de uma tabela com classes, e o formulário da prova traz essas fórmulas.',
    'Mais do que isso, montar a tabela (pontos médios, frequência acumulada, produtos) é o primeiro passo das contas de variância dos tópicos 2 e 3. Se você já domina, faça só os exercícios; se travar, leia a lição.',
  ],
  estudar: [
    'As colunas de uma distribuição: classes, x_i (ponto médio), f_i, F_i, fr_i, Fr_i',
    'O que quer dizer 150 ⊢ 154 (inclui o 150, exclui o 154)',
    'Média em tabela: soma de x_i·f_i dividida por Σf_i',
    'Mediana com classes: posição Σf/2, classe pela coluna F, fórmula com F_ant',
    'Separatrizes (quartis, decis, percentis) pela fórmula S_c do formulário',
    'Amplitude interquartil (Q3 − Q1)',
  ],
  roteiro: [
    { tempo: '0h00 – 0h30', atividade: 'Ler a lição até "Mediana", refazendo a tabela das alturas no papel.' },
    { tempo: '0h30 – 0h50', atividade: 'Ler separatrizes e os erros comuns. Fazer o teste rápido.' },
    { tempo: '0h50 – 1h30', atividade: 'Exercícios: do básico ao avançado. Use as dicas antes de abrir a resolução.' },
  ],
  licao,
  aulas: [],
  leituras: [],
  material: [
    { fonte: 'Lista do 2º bimestre · formulário', trecho: 'coluna da esquerda e do meio', sobre: 'Fórmulas de AA, k, h, x_i, f_i, F_i, média, mediana (Md) e separatriz (S_c).' },
    { fonte: 'Lista do 2º bimestre · Parte 2', trecho: 'questão 2', sobre: 'Mediana e primeiro quartil de uma distribuição com classes (resolvida na página "Lista resolvida").' },
    { fonte: 'Aula 7 · Dispersão e Variabilidade (PPTX)', trecho: 'slide 15', sobre: 'A tabela de alturas 150–174 usada nos exemplos deste tópico.' },
  ],
  quiz: [
    {
      pergunta: 'Numa distribuição com classes, como se escolhe a classe mediana?',
      opcoes: [
        'A classe com a maior frequência simples $f_i$',
        t`A primeira classe cuja frequência acumulada $F_i$ alcança $\sum f_i / 2$`,
        'A classe do meio da tabela (a 3ª de 5, por exemplo)',
        'A classe cujo ponto médio é mais próximo da média',
      ],
      correta: 1,
      explicacao: t`A mediana é o valor da posição $\sum f_i/2$; quem diz em que classe essa posição cai é a coluna acumulada $F_i$. A classe de maior $f_i$ é a classe modal, outra coisa.`,
    },
    {
      pergunta: t`Na classe $2 \vdash 4$, o valor 4 pertence a ela?`,
      opcoes: ['Sim, os dois limites estão incluídos', t`Não, ele pertence à classe seguinte ($4 \vdash 6$)`, 'Depende da frequência da classe', 'Não pertence a nenhuma classe'],
      correta: 1,
      explicacao: t`O símbolo $\vdash$ inclui o limite inferior e exclui o superior. O 4 é o limite inferior da classe seguinte.`,
    },
    {
      pergunta: t`Com $\sum f_i = 40$, qual a posição do terceiro quartil $Q_3$?`,
      opcoes: ['10', '20', '30', '3'],
      correta: 2,
      explicacao: t`Posição $= \frac{c \sum f_i}{p} = \frac{3 \cdot 40}{4} = 30$. A posição 10 é a de $Q_1$ e a 20, a da mediana.`,
    },
    {
      pergunta: 'Na fórmula da mediana, o que é $F_{ant}$?',
      opcoes: [
        'A frequência acumulada da própria classe mediana',
        'A frequência acumulada da classe anterior à classe mediana',
        'A frequência simples da classe anterior',
        'O total de dados dividido por 2',
      ],
      correta: 1,
      explicacao: '$F_{ant}$ é quantos dados há antes de a classe mediana começar. Usar o $F$ da própria classe deixa o colchete negativo e joga a mediana para fora da classe.',
    },
    {
      pergunta: 'Qual destas medidas NÃO muda se o maior valor de um conjunto for trocado por um valor muito maior?',
      opcoes: ['Amplitude total', 'Média', 'Amplitude interquartil', 'Desvio padrão'],
      correta: 2,
      explicacao: 'A amplitude interquartil ($Q_3 - Q_1$) olha só os 50% centrais. O valor extremo muda a amplitude, a média e o desvio padrão.',
    },
  ],
  tarefas: [],
  exercicios: [
    {
      id: 't1-tabela-discreta',
      titulo: 'Média e mediana numa tabela sem classes',
      nivel: 'basico',
      fonte: 'Dados da Tarefa 1c da Aula 7',
      enunciado: t`Considere a distribuição:

| $x_i$ | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|
| $f_i$ | 2 | 13 | 7 | 5 | 3 |

Calcule a média e a mediana.`,
      itens: [
        {
          rotulo: 'Média',
          resposta: {
            tipo: 'numero',
            valor: 3.8,
            tolerancia: 0.01,
            exibir: t`$\bar{x} = 114/30 = 3{,}8$`,
            armadilhas: [{ valor: 4, explicacao: 'Você fez a média simples dos $x_i$ (2, 3, 4, 5, 6), ignorando quantas vezes cada um aparece. Cada $x_i$ precisa ser multiplicado pela sua frequência.' }],
          },
        },
        {
          rotulo: 'Mediana',
          resposta: {
            tipo: 'numero',
            valor: 3.5,
            tolerancia: 0.01,
            exibir: t`$Md = \frac{3 + 4}{2} = 3{,}5$`,
            armadilhas: [
              { valor: 4, explicacao: 'Você pegou o valor do meio da coluna $x_i$ (o 4 é o 3º de 5 valores). A mediana é o valor do meio dos **30 dados**, não da lista de valores distintos.' },
              { valor: 3, explicacao: 'Com $n = 30$ (par), a mediana é a média do 15º e do 16º dados. O 15º é 3, mas o 16º já é 4.' },
            ],
          },
        },
      ],
      dicas: [
        'Some os $f_i$: são 30 dados. Para a média, faça a coluna $x_i f_i$ e divida a soma por 30.',
        'Para a mediana, faça a coluna acumulada $F_i$: 2, 15, 22, 27, 30. Com 30 dados, a mediana é a média dos dados nas posições 15 e 16.',
      ],
      solucao: t`**Média.** $\sum x_i f_i = 2 \cdot 2 + 3 \cdot 13 + 4 \cdot 7 + 5 \cdot 5 + 6 \cdot 3 = 4 + 39 + 28 + 25 + 18 = 114$. Logo $\bar{x} = \frac{114}{30} = 3{,}8$.

**Mediana.** Sem classes, não se usa a fórmula com $l^*$ e $h^*$: basta achar os dados centrais. Com $n = 30$ (par), são o 15º e o 16º.

| $x_i$ | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|
| $F_i$ | 2 | 15 | 22 | 27 | 30 |

As posições 3 a 15 valem 3; as posições 16 a 22 valem 4. Então $Md = \frac{3 + 4}{2} = 3{,}5$.

**Interpretação.** A média (3,8) fica acima da mediana (3,5) porque os valores 5 e 6 puxam a média para cima.`,
      metodo: 'Média ponderada e mediana de dados não agrupados em classes',
    },
    {
      id: 't1-classes-separatrizes',
      titulo: 'Mediana e quartis com classes',
      nivel: 'intermediario',
      fonte: 'Dados da Tarefa 1b da Aula 7',
      enunciado: t`Considere a distribuição:

| Classes | $0 \vdash 6$ | $6 \vdash 12$ | $12 \vdash 18$ | $18 \vdash 24$ | $24 \vdash 30$ | $30 \vdash 36$ | $36 \vdash 42$ |
|---|---|---|---|---|---|---|---|
| $f_i$ | 10 | 15 | 8 | 7 | 5 | 4 | 1 |

Calcule a mediana, o primeiro quartil e o terceiro quartil.`,
      itens: [
        {
          rotulo: 'Mediana',
          resposta: {
            tipo: 'numero',
            valor: 12,
            tolerancia: 0.01,
            exibir: t`$Md = 6 + \frac{(25 - 10) \cdot 6}{15} = 12$`,
            armadilhas: [{ valor: 6, explicacao: 'Você usou como $F_{ant}$ o $F$ da própria classe (25). $F_{ant}$ é o acumulado da classe **anterior**: 10.' }],
          },
        },
        {
          rotulo: 'Primeiro quartil',
          resposta: {
            tipo: 'numero',
            valor: 7,
            tolerancia: 0.01,
            exibir: t`$Q_1 = 6 + \frac{(12{,}5 - 10) \cdot 6}{15} = 7$`,
            armadilhas: [
              { valor: 1, explicacao: 'Você usou o $F$ da própria classe (25) no lugar de $F_{ant} = 10$, e o colchete ficou negativo. O resultado caiu fora da classe, sinal de erro.' },
              { valor: 3, explicacao: t`Esse é o percentil 10 (posição 5). Para $Q_1$, a posição é $\frac{1 \cdot 50}{4} = 12{,}5$.` },
            ],
          },
        },
        {
          rotulo: 'Terceiro quartil',
          resposta: {
            tipo: 'numero',
            valor: 21.857,
            tolerancia: 0.01,
            exibir: t`$Q_3 = 18 + \frac{(37{,}5 - 33) \cdot 6}{7} \approx 21{,}86$`,
            armadilhas: [{ valor: 21, explicacao: t`Você escolheu a classe $24 \vdash 30$. A posição 37,5 é alcançada antes: a classe $18 \vdash 24$ já tem $F = 40 \geq 37{,}5$.` }],
          },
        },
      ],
      dicas: [
        'Monte a coluna $F_i$: 10, 25, 33, 40, 45, 49, 50. O total é 50.',
        t`Posições: mediana $50/2 = 25$; $Q_1$: $50/4 = 12{,}5$; $Q_3$: $3 \cdot 50/4 = 37{,}5$. Para cada uma, ache a **primeira** classe cujo $F_i$ alcança a posição.`,
        t`A mediana cai na classe $6 \vdash 12$, que tem $F = 25$ exatamente. $F_{ant} = 10$, $f^* = 15$, $h = 6$.`,
      ],
      solucao: t`Coluna acumulada: $F_i$ = 10, 25, 33, 40, 45, 49, 50. Amplitude de classe $h = 6$.

**Mediana.** Posição $\frac{50}{2} = 25$. A primeira classe com $F_i \geq 25$ é $6 \vdash 12$ ($F = 25$). Então $l^* = 6$, $F_{ant} = 10$, $f^* = 15$:
$$Md = 6 + \frac{(25 - 10) \times 6}{15} = 6 + 6 = 12$$

**Primeiro quartil.** Posição $\frac{1 \cdot 50}{4} = 12{,}5$. Mesma classe ($F = 25 \geq 12{,}5$):
$$Q_1 = 6 + \frac{(12{,}5 - 10) \times 6}{15} = 6 + 1 = 7$$

**Terceiro quartil.** Posição $\frac{3 \cdot 50}{4} = 37{,}5$. Classe $12 \vdash 18$ tem $F = 33 < 37{,}5$; classe $18 \vdash 24$ tem $F = 40 \geq 37{,}5$. Então $l^* = 18$, $F_{ant} = 33$, $f^* = 7$:
$$Q_3 = 18 + \frac{(37{,}5 - 33) \times 6}{7} = 18 + \frac{27}{7} \approx 21{,}86$$

**Conferência.** Cada resultado caiu dentro da sua classe. A mediana (12) bateu exatamente no limite superior da classe porque a posição 25 é o último dado dela.`,
      metodo: 'Separatriz S_c (mediana e quartis) em dados agrupados',
    },
    {
      id: 't1-sturges-aiq',
      titulo: 'Do dado bruto às classes, e a amplitude interquartil',
      nivel: 'avancado',
      enunciado: t`Os 50 dados da distribuição do exercício anterior vieram de uma amostra cujo menor valor era 0 e cujo maior valor estava logo abaixo de 42. Antes de montar a tabela, era preciso decidir o número e a largura das classes.

Use $AA = 42$ e $n = 50$. Depois, com a tabela pronta, responda às perguntas abaixo.`,
      itens: [
        {
          rotulo: 'a) Número de classes k pela regra de Sturges (arredonde para cima)',
          resposta: { tipo: 'numero', valor: 7, tolerancia: 0.45, exibir: t`$k \cong 3{,}3 \cdot \log 50 + 1 \approx 6{,}6 \Rightarrow 7$` },
        },
        {
          rotulo: 'b) Amplitude de cada classe h',
          resposta: {
            tipo: 'numero',
            valor: 6,
            tolerancia: 0.01,
            exibir: '$h = AA / k = 42 / 7 = 6$',
            armadilhas: [{ valor: 6.36, explicacao: 'Você dividiu 42 por 6,6 (o $k$ antes de arredondar). O número de classes tem que ser inteiro; use $k = 7$.' }],
          },
        },
        {
          rotulo: 'c) Amplitude interquartil (Q3 − Q1)',
          resposta: {
            tipo: 'numero',
            valor: 14.857,
            tolerancia: 0.02,
            exibir: t`$AIQ \approx 21{,}86 - 7 = 14{,}86$`,
            armadilhas: [{ valor: 42, explicacao: 'Essa é a amplitude total ($L_k - l_1$). A amplitude interquartil é $Q_3 - Q_1$, a distância que contém os 50% centrais.' }],
          },
        },
        {
          rotulo: 'd) Nono decil D9',
          resposta: {
            tipo: 'numero',
            valor: 30,
            tolerancia: 0.01,
            exibir: t`$D_9 = 24 + \frac{(45 - 40) \cdot 6}{5} = 30$`,
            armadilhas: [{ valor: 36, explicacao: t`A posição de $D_9$ é $\frac{9 \cdot 50}{10} = 45$, alcançada na classe $24 \vdash 30$ ($F = 45$), e não na seguinte.` }],
          },
        },
      ],
      dicas: [
        t`$\log 50 \approx 1{,}699$. Multiplique por 3,3 e some 1.`,
        t`Para separatrizes de decil, $p = 10$: a posição de $D_9$ é $\frac{9 \sum f_i}{10}$.`,
        t`Os quartis já foram calculados no exercício anterior: $Q_1 = 7$ e $Q_3 \approx 21{,}86$.`,
      ],
      solucao: t`**a)** $k \cong 3{,}3 \cdot \log 50 + 1 = 3{,}3 \times 1{,}699 + 1 \approx 6{,}61$. Arredondando para cima, $k = 7$ classes.

**b)** $h = \dfrac{AA}{k} = \dfrac{42}{7} = 6$. É exatamente a largura da tabela do exercício anterior.

**c)** Do exercício anterior, $Q_1 = 7$ e $Q_3 \approx 21{,}86$. Então $AIQ = 21{,}86 - 7 \approx 14{,}86$. Metade dos dados está num intervalo de cerca de 15 unidades, enquanto a amplitude total é 42: a distribuição tem uma "cauda" longa à direita.

**d)** Posição $\frac{9 \cdot 50}{10} = 45$. $F$ acumulado: 10, 25, 33, 40, **45**. A classe é $24 \vdash 30$, com $F_{ant} = 40$, $f^* = 5$:
$$D_9 = 24 + \frac{(45 - 40) \times 6}{5} = 24 + 6 = 30$$
90% dos dados estão abaixo de 30.`,
      metodo: 'Regra de Sturges e separatrizes',
    },
  ],
}

export const termos01: Termo[] = [
  { termo: 'Frequência acumulada (F_i)', definicao: t`Soma das frequências até a classe $i$, inclusive. A última é igual ao total $\sum f_i$. É a coluna que localiza a mediana e os quartis.`, dia: 1 },
  { termo: 'Ponto médio (x_i)', definicao: t`O representante de uma classe nas contas: $x_i = \frac{l_i + L_i}{2}$.`, dia: 1 },
  { termo: 'Mediana (Md)', definicao: 'Valor que divide os dados ordenados ao meio: 50% abaixo, 50% acima. Com classes, usa a fórmula do formulário com $F_{ant}$.', dia: 1 },
  { termo: 'Separatriz', definicao: 'Valor que corta os dados ordenados numa proporção: quartis (4 partes), decis (10), percentis (100). Fórmula $S_c$ do formulário.', dia: 1 },
  { termo: 'Amplitude interquartil', definicao: '$Q_3 - Q_1$: a largura do intervalo que contém os 50% centrais dos dados. Não é afetada por valores extremos.', dia: 1 },
  { termo: 'Regra de Sturges', definicao: t`Sugere o número de classes: $k \cong 3{,}3 \cdot \log n + 1$.`, dia: 1 },
]
