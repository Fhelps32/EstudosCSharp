import type { Exercicio, Pergunta } from '../../../tipos.ts'

const t = String.raw

// Lista de exercícios do 2º bimestre (PDF do professor), transcrita sem alterar enunciados nem alternativas.
// Os comentários das respostas e os avisos de ambiguidade são nossos.

const AFIRMACOES = ['Apenas I.', 'Apenas II.', 'Apenas III.', 'Apenas I e II.', 'I, II e III.']
const ASSERCAO = [
  'As asserções I e II são verdadeiras, e a II é uma justificativa correta da I.',
  'As asserções I e II são verdadeiras, mas a II não é uma justificativa correta da I.',
  'A asserção I é verdadeira e a asserção II é falsa.',
  'A asserção I é falsa e a asserção II é verdadeira.',
  'Ambas as asserções são falsas.',
]

const lista = (...itens: string[]) => '\n\n' + itens.map((s, i) => `- **${['I', 'II', 'III'][i]}.** ${s}`).join('\n')
const assercao = (contexto: string, i: string, ii: string) => `${contexto}\n\n- **I.** ${i}\n- **PORQUE**\n- **II.** ${ii}`

export interface QuestaoLista extends Pergunta {
  topico: number
}

export const parte1: QuestaoLista[] = [
  {
    topico: 2,
    pergunta: 'Um engenheiro de controle de qualidade está avaliando a consistência do diâmetro de peças produzidas por duas máquinas diferentes. Ele coletou amostras e calculou algumas medidas. Qual medida de dispersão indica a diferença entre o maior e o menor valor de um conjunto de dados?',
    opcoes: ['Amplitude', 'Variância', 'Desvio Padrão', 'Coeficiente de Variação', 'Mediana'],
    correta: 0,
    explicacao: t`Amplitude total: $AT = x_{máx} - x_{mín}$. A mediana nem é medida de dispersão (é de posição).`,
  },
  {
    topico: 4,
    pergunta: 'Em um jogo de tabuleiro, um jogador lança um dado honesto de seis faces (numeradas de 1 a 6). Qual é a probabilidade de o jogador obter um número par neste lançamento?',
    opcoes: ['1/6', '1/3', '1/2', '2/3', '5/6'],
    correta: 2,
    explicacao: t`Pares: {2, 4, 6}. $p(E) = \frac{n(E)}{n(S)} = \frac{3}{6} = \frac{1}{2}$.`,
  },
  {
    topico: 7,
    pergunta: 'Uma empresa de telecomunicações está analisando o número de chamadas de suporte recebidas por hora. Esta variável é discreta, pois assume apenas valores inteiros (0, 1, 2, ...). Qual é o nome da função que associa cada valor possível de uma variável aleatória discreta à sua probabilidade?',
    opcoes: ['Função Densidade de Probabilidade (FDP)', 'Função de Distribuição Acumulada (FDA)', 'Função Massa de Probabilidade (FMP)', 'Função de Verossimilhança', 'Função de Perda'],
    correta: 2,
    explicacao: 'FMP: dá P(X = x) para cada valor de uma variável discreta. A FDP é para contínuas; a FDA dá a probabilidade acumulada P(X ≤ x).',
  },
  {
    topico: 8,
    pergunta: 'Um pesquisador está estudando a eficácia de um novo medicamento. Ele seleciona 10 pacientes e observa se cada um apresenta melhora (sucesso) ou não (fracasso) após o tratamento. A probabilidade de melhora é a mesma para todos os pacientes e os resultados são independentes. Este cenário se encaixa em qual distribuição de probabilidade?',
    opcoes: ['Distribuição Normal', 'Distribuição de Poisson', 'Distribuição Exponencial', 'Distribuição Binomial', 'Distribuição Uniforme'],
    correta: 3,
    explicacao: 'As 4 condições da binomial aparecem no enunciado: n fixo (10), dois resultados, p constante e independência. Normal, Poisson, Exponencial e Uniforme não fazem parte do conteúdo do bimestre: são só distratores.',
  },
  {
    topico: 2,
    pergunta: 'Um grupo de estudantes obteve as seguintes notas em uma prova: 60, 70, 70, 80, 90. Qual é a amplitude dessas notas?',
    opcoes: ['10', '20', '30', '40', '50'],
    correta: 2,
    explicacao: t`$AT = 90 - 60 = 30$.`,
  },
  {
    topico: 4,
    pergunta: 'Uma urna contém 3 bolas vermelhas e 7 bolas azuis. Se uma bola for retirada aleatoriamente, qual é a probabilidade de ela ser vermelha?',
    opcoes: ['3/10', '7/10', '1/3', '1/7', '1/10'],
    correta: 0,
    explicacao: t`3 vermelhas em 10 bolas: $\frac{3}{10}$. O denominador é o total de bolas, não o número de azuis.`,
  },
  {
    topico: 7,
    pergunta: 'O valor esperado (ou média) de uma variável aleatória discreta X é uma medida de sua tendência central. Como ele é calculado?',
    opcoes: ['Somando todos os valores possíveis de X', 'Dividindo a soma dos valores pela quantidade de valores', 'Multiplicando cada valor de X por sua probabilidade e somando os resultados', 'Encontrando o valor que ocorre com maior frequência', 'Calculando a raiz quadrada da variância'],
    correta: 2,
    explicacao: t`$E(x) = \mu = \sum x \cdot P(x)$. A alternativa B é a média simples, que ignora que uns valores são mais prováveis que outros.`,
  },
  {
    topico: 8,
    pergunta: 'Para que uma variável aleatória siga uma Distribuição Binomial, quais são as duas características principais de cada tentativa (ensaio de Bernoulli)?',
    opcoes: ['Ser contínua e dependente', 'Ter média e variância iguais', 'Ter apenas dois resultados possíveis (sucesso/fracasso) e probabilidade constante de sucesso', 'Ser simétrica e unimodal', 'Ter um número infinito de tentativas'],
    correta: 2,
    explicacao: 'Dois resultados e p constante. As outras duas condições (n fixo e independência) se referem ao conjunto das tentativas.',
  },
  {
    topico: 2,
    pergunta: 'Qual medida de dispersão é a raiz quadrada da variância?',
    opcoes: ['Amplitude', 'Desvio Padrão', 'Coeficiente de Variação', 'Mediana', 'Moda'],
    correta: 1,
    explicacao: t`$s = \sqrt{s^2}$.`,
  },
  {
    topico: 4,
    pergunta: 'Em um baralho comum de 52 cartas, qual é a probabilidade de retirar aleatoriamente uma carta de copas?',
    opcoes: ['1/52', '1/26', '1/13', '1/4', '1/2'],
    correta: 3,
    explicacao: t`13 cartas de copas em 52: $\frac{13}{52} = \frac{1}{4}$.`,
  },
  {
    topico: 7,
    pergunta: 'Uma variável aleatória contínua pode assumir qualquer valor dentro de um intervalo. Qual função descreve a probabilidade de uma variável aleatória contínua assumir um valor dentro de um intervalo específico?',
    opcoes: ['Função Massa de Probabilidade (FMP)', 'Função de Distribuição Acumulada (FDA)', 'Função de Verossimilhança', 'Função Densidade de Probabilidade (FDP)', 'Função de Confiabilidade'],
    correta: 3,
    explicacao: t`A FDP: a probabilidade de um intervalo é a área sob ela. **Observação:** a FDA também dá essa probabilidade, por $F(b) - F(a)$; mas a resposta esperada é a FDP, que é "a" função que descreve a distribuição de uma contínua.`,
  },
  {
    topico: 8,
    pergunta: "Em uma Distribuição Binomial, o que representa o parâmetro 'n'?",
    opcoes: ['A probabilidade de sucesso', 'O número de sucessos', 'O número de tentativas', 'A probabilidade de fracasso', 'O número de eventos de interesse'],
    correta: 2,
    explicacao: 'n é o número de provas (tentativas). O número de sucessos é x.',
  },
  {
    topico: 2,
    pergunta: 'Dois conjuntos de dados têm a mesma média, mas um deles possui um desvio padrão muito maior. O que isso indica sobre o conjunto com maior desvio padrão?',
    opcoes: ['Ele tem menos valores', 'Ele é mais consistente', 'Ele é mais disperso', 'Ele tem a mediana maior', 'Ele é mais simétrico'],
    correta: 2,
    explicacao: 'Maior desvio padrão (com a mesma média) = valores mais afastados da média = mais disperso, menos consistente.',
  },
  {
    topico: 6,
    pergunta: 'Se a probabilidade de chover amanhã é de 0,30, qual é a probabilidade de NÃO chover amanhã?',
    opcoes: ['0,30', '0,50', '0,70', '1,00', '0,00'],
    correta: 2,
    explicacao: t`Complementares: $Q = 1 - P = 1 - 0{,}30 = 0{,}70$.`,
  },
  {
    topico: 7,
    pergunta: 'A variância de uma variável aleatória mede o quão dispersos os valores da variável estão em relação à sua média. Para uma variável aleatória discreta, como a variância é geralmente calculada?',
    opcoes: ['Somando os valores ao quadrado', 'Calculando a diferença entre o maior e o menor valor', 'Calculando a média dos desvios absolutos', 'Calculando o valor esperado dos quadrados dos desvios em relação à média', 'Multiplicando o valor esperado pela probabilidade'],
    correta: 3,
    explicacao: t`$\sigma^2 = \sum (x - \mu)^2 \cdot P(x)$: o valor esperado dos desvios ao quadrado. B é a amplitude.`,
  },
  {
    topico: 8,
    pergunta: "Em uma Distribuição Binomial, o que representa o parâmetro 'p'?",
    opcoes: ['O número de tentativas', 'O número de fracassos', 'A probabilidade de sucesso em uma única tentativa', 'A probabilidade de fracasso em uma única tentativa', 'O número de eventos'],
    correta: 2,
    explicacao: t`p é a probabilidade de sucesso em cada prova. A de fracasso é $q = 1 - p$.`,
  },
  {
    topico: 2,
    pergunta: 'O Coeficiente de Variação (CV) é uma medida de dispersão relativa. Quando é particularmente útil usar o CV?',
    opcoes: ['Quando os dados são nominais', 'Quando os dados são ordinais', 'Quando se quer comparar a variabilidade de conjuntos de dados com médias muito diferentes', 'Quando se quer apenas a amplitude dos dados', 'Quando a variância é zero'],
    correta: 2,
    explicacao: 'O CV divide o desvio padrão pela média: permite comparar dispersões de conjuntos com médias (ou unidades) diferentes.',
  },
  {
    topico: 6,
    pergunta: 'Eventos mutuamente exclusivos são aqueles que não podem ocorrer ao mesmo tempo. Se A e B são eventos mutuamente exclusivos, qual é a probabilidade de A e B ocorrerem juntos, ou seja, P(A e B)?',
    opcoes: ['P(A) + P(B)', 'P(A) * P(B)', '1', '0', 'P(A) - P(B)'],
    correta: 3,
    explicacao: 'Se não podem ocorrer juntos, P(A e B) = 0. A alternativa A é P(A ou B) para exclusivos; a B é P(A e B) para independentes.',
  },
  {
    topico: 7,
    pergunta: 'Em uma distribuição de probabilidades, a soma de todas as probabilidades de todos os resultados possíveis de uma variável aleatória discreta deve ser igual a:',
    opcoes: ['0', '0.5', '1', 'Um valor negativo', 'O número de resultados'],
    correta: 2,
    explicacao: t`Primeira condição de uma distribuição: $\sum P(x) = 1$.`,
  },
  {
    topico: 8,
    pergunta: 'Qual é a média (valor esperado) de uma variável aleatória X que segue uma Distribuição Binomial com parâmetros n (número de tentativas) e p (probabilidade de sucesso)?',
    opcoes: ['n * p', 'n / p', 'n + p', 'n - p', 'p / n'],
    correta: 0,
    explicacao: t`$\mu = np$.`,
  },
  {
    topico: 2,
    pergunta: 'Um analista de dados precisa identificar qual de dois processos de produção de parafusos tem menor variabilidade em seu comprimento. Ele calcula o desvio padrão de cada processo. O que um desvio padrão menor indica?',
    opcoes: ['Maior média', 'Menor média', 'Maior consistência', 'Menor consistência', 'Dados mais assimétricos'],
    correta: 2,
    explicacao: 'Desvio padrão menor = valores mais próximos da média = processo mais consistente (regular). O desvio não diz nada sobre o valor da média.',
  },
  {
    topico: 6,
    pergunta: 'Se dois eventos A e B são independentes, a ocorrência de um não afeta a probabilidade do outro. Qual é a probabilidade de A e B ocorrerem juntos, P(A e B), se eles são independentes?',
    opcoes: ['P(A) + P(B)', 'P(A) * P(B)', 'P(A) / P(B)', 'P(A) - P(B)', '1'],
    correta: 1,
    explicacao: t`Regra do produto para independentes: $p(E) = p(A) \times p(B)$.`,
  },
  {
    topico: 7,
    pergunta: 'Uma variável aleatória é uma função que associa um número real a cada resultado de um experimento aleatório. Qual a principal diferença entre uma variável aleatória discreta e uma contínua?',
    opcoes: [
      'A discreta assume valores negativos e a contínua não',
      'A discreta assume valores inteiros e a contínua pode assumir qualquer valor em um intervalo',
      'A discreta é sempre finita e a contínua é sempre infinita',
      'A discreta é usada para experimentos com sucesso/fracasso e a contínua para experimentos com múltiplos resultados',
      'A discreta tem média e a contínua não',
    ],
    correta: 1,
    explicacao: 'Discreta: valores que se contam; contínua: qualquer valor num intervalo. **Observação:** "inteiros" é uma simplificação (uma discreta pode valer 0,5; 1; 1,5...), mas é a alternativa esperada.',
  },
  {
    topico: 8,
    pergunta: 'Qual é a variância de uma variável aleatória X que segue uma Distribuição Binomial com parâmetros n (número de tentativas) e p (probabilidade de sucesso)?',
    opcoes: ['n * p', 'n * p * (1-p)', 'n / p', 'p * (1-p)', 'n * (1-p)'],
    correta: 1,
    explicacao: t`$\sigma^2 = npq = np(1 - p)$. A alternativa A é a média.`,
  },
  {
    topico: 2,
    pergunta: 'Em uma pesquisa sobre a idade dos participantes de um evento, os dados coletados variaram de 18 a 65 anos. A diferença entre a idade máxima e a idade mínima representa qual medida de dispersão?',
    opcoes: ['Variância', 'Desvio Padrão', 'Coeficiente de Variação', 'Amplitude', 'Intervalo Interquartil'],
    correta: 3,
    explicacao: t`Máximo menos mínimo é a amplitude total ($65 - 18 = 47$ anos). O intervalo interquartil é $Q_3 - Q_1$.`,
  },
  {
    topico: 2,
    pergunta:
      'Uma empresa de consultoria financeira está analisando o desempenho de dois fundos de investimento, Fundo A e Fundo B, ao longo de um ano. Ambos os fundos tiveram um retorno médio anual de 10%. Para avaliar o risco, a empresa considerou as seguintes afirmações sobre as medidas de dispersão:' +
      lista(
        'Um desvio padrão de 2% para o Fundo A e 5% para o Fundo B indica que o Fundo A é mais consistente em seus retornos.',
        'O Coeficiente de Variação (CV) é uma medida de dispersão relativa e é útil para comparar a variabilidade de conjuntos de dados com médias diferentes.',
        'Se a amplitude interquartil do Fundo A for menor que a do Fundo B, isso significa que os 50% centrais dos retornos do Fundo A são mais concentrados.',
      ) +
      '\n\nQuais afirmações estão corretas?',
    opcoes: AFIRMACOES,
    correta: 4,
    explicacao: t`**I** verdadeira: mesma média e desvio menor, mais consistente. **II** verdadeira: é a definição de uso do CV. **III** verdadeira: entre $Q_1$ e $Q_3$ estão os 50% centrais; AIQ menor, mais concentrados.`,
  },
  {
    topico: 6,
    pergunta:
      'Em um estudo sobre a satisfação do cliente, um gerente de marketing está analisando a probabilidade de um cliente comprar um produto (Evento A) e a probabilidade de ele recomendar o produto a um amigo (Evento B). Ele considera as seguintes declarações:' +
      lista(
        'Se P(A) = 0,6 e P(B) = 0,4, a probabilidade de um cliente comprar E recomendar (P(A e B)) é 0,24 se os eventos forem independentes.',
        'Se P(A ou B) = P(A) + P(B), então os eventos A e B são mutuamente exclusivos.',
        'A probabilidade condicional P(A|B) representa a probabilidade de o cliente comprar o produto, DADO que ele já o recomendou.',
      ) +
      '\n\nQuais afirmações estão corretas?',
    opcoes: AFIRMACOES,
    correta: 4,
    explicacao: t`**I** verdadeira: $0{,}6 \times 0{,}4 = 0{,}24$. **II** verdadeira: pela regra geral, $P(A \text{ ou } B) = P(A) + P(B) - P(A \text{ e } B)$; se vale a soma simples, $P(A \text{ e } B) = 0$. **III** verdadeira: é a leitura de "A dado B". A regra geral e a condicional não estão nos slides; veja o fim da lição do Tópico 6.`,
  },
  {
    topico: 7,
    pergunta:
      'Um estatístico está modelando o número de falhas por dia em uma linha de produção usando uma distribuição de probabilidades. Ele faz as seguintes considerações:' +
      lista(
        'Para uma variável aleatória discreta, a soma das probabilidades de todos os valores possíveis deve ser igual a 1.',
        'O valor esperado de uma variável aleatória representa sua média de longo prazo, ponderada pelas probabilidades de cada resultado.',
        'Em uma Função Densidade de Probabilidade (FDP) para uma variável aleatória contínua, a área total sob a curva deve ser igual a 1.',
      ) +
      '\n\nQuais afirmações estão corretas?',
    opcoes: AFIRMACOES,
    correta: 4,
    explicacao: 'As três são verdadeiras. I é a condição de uma distribuição; II é a definição de E(x); III é a versão contínua de I (a área total faz o papel da soma).',
  },
  {
    topico: 8,
    pergunta:
      'Um gerente de projeto está avaliando a probabilidade de sucesso de 8 tarefas independentes, cada uma com 70% de chance de ser concluída no prazo. Ele considera a aplicação da Distribuição Binomial e as seguintes afirmações:' +
      lista(
        'O número de tentativas (n) é 8, e a probabilidade de sucesso (p) é 0,7.',
        'A probabilidade de exatamente 6 tarefas serem concluídas no prazo pode ser calculada usando a fórmula da Distribuição Binomial.',
        'A média do número de tarefas concluídas no prazo seria 5,6 (8 * 0,7).',
      ) +
      '\n\nQuais afirmações estão corretas?',
    opcoes: AFIRMACOES,
    correta: 4,
    explicacao: t`As três são verdadeiras. Em II, $P(6) = \frac{8!}{2!\,6!} \cdot 0{,}7^6 \cdot 0{,}3^2 \approx 0{,}2965$ (exercício "Tarefas no prazo" do Tópico 8). Em III, $\mu = np = 5{,}6$.`,
  },
  {
    topico: 2,
    pergunta:
      'Um professor de educação física está comparando a altura de alunos de duas turmas diferentes. Ele observa que a amplitude das alturas na Turma A é de 20 cm, enquanto na Turma B é de 15 cm. Ele reflete sobre as seguintes afirmações:' +
      lista(
        'A amplitude é uma medida de dispersão simples, mas é muito sensível a valores extremos (outliers).',
        'O desvio padrão é uma medida de dispersão mais robusta do que a amplitude, pois considera todos os valores do conjunto de dados.',
        'Um coeficiente de variação de 10% indica que o desvio padrão é 10% da média, sendo útil para comparar a variabilidade entre turmas com alturas médias diferentes.',
      ) +
      '\n\nQuais afirmações estão corretas?',
    opcoes: AFIRMACOES,
    correta: 4,
    explicacao: t`A resposta esperada é "I, II e III". **Observação sobre II:** "robusta" aqui quer dizer "mais completa, usa todos os dados". Em estatística, "robusta" costuma significar "pouco afetada por outliers", e o desvio padrão também é afetado por eles. Na prova, siga a leitura do professor.`,
  },
  {
    topico: 6,
    pergunta:
      'Em um experimento com moedas viciadas, a probabilidade de sair cara (C) é 0,6 e coroa (K) é 0,4. Considere o lançamento de duas moedas viciadas e independentes. Um estudante faz as seguintes afirmações:' +
      lista(
        'A probabilidade de obter duas caras consecutivas (C e C) é 0,36.',
        'A probabilidade de obter uma cara e uma coroa (em qualquer ordem) é P(C e K) + P(K e C) = (0,6 * 0,4) + (0,4 * 0,6) = 0,24 + 0,24 = 0,48.',
        'A probabilidade de obter pelo menos uma cara é 1 - P(nenhuma cara) = 1 - P(K e K) = 1 - (0,4 * 0,4) = 1 - 0,16 = 0,84.',
      ) +
      '\n\nQuais afirmações estão corretas?',
    opcoes: AFIRMACOES,
    correta: 4,
    explicacao: t`I: $0{,}6^2 = 0{,}36$ (independentes). II: duas ordens exclusivas, somadas. III: complementar de "nenhuma cara". As três estão certas, e juntas resumem o Tópico 6.`,
  },
  {
    topico: 7,
    pergunta:
      'Um pesquisador está analisando a distribuição do tempo de vida (em horas) de um componente eletrônico, que é uma variável aleatória contínua. Ele considera as seguintes propriedades:' +
      lista(
        'A função densidade de probabilidade (FDP) f(x) deve ser não negativa para todos os valores de x.',
        'A probabilidade de o componente ter um tempo de vida exatamente igual a um valor específico (por exemplo, P(X=100h)) é zero para variáveis aleatórias contínuas.',
        'A área sob a curva da FDP entre dois pontos a e b representa a probabilidade de o tempo de vida do componente estar nesse intervalo, P(a <= X <= b).',
      ) +
      '\n\nQuais afirmações estão corretas?',
    opcoes: AFIRMACOES,
    correta: 4,
    explicacao: 'As três são propriedades da FDP: não negativa, ponto com probabilidade zero e probabilidade como área.',
  },
  {
    topico: 8,
    pergunta:
      'Um controle de qualidade verifica um lote de 20 produtos, sabendo que 5% dos produtos são defeituosos. O número de produtos defeituosos na amostra segue uma distribuição binomial. Analise as afirmações:' +
      lista(
        'O número de tentativas (n) é 20, e a probabilidade de sucesso (p) é 0,05 (considerando "defeituoso" como sucesso para o cálculo).',
        'A média esperada de produtos defeituosos na amostra é de 1 (20 * 0,05).',
        'A variância do número de produtos defeituosos é 0,95 (20 * 0,05 * 0,95).',
      ) +
      '\n\nQuais afirmações estão corretas?',
    opcoes: AFIRMACOES,
    correta: 4,
    explicacao: t`$n = 20$, $p = 0{,}05$; $\mu = 1$; $\sigma^2 = npq = 20 \times 0{,}05 \times 0{,}95 = 0{,}95$. Repare: "sucesso" é o que contamos, mesmo sendo um defeito.`,
  },
  {
    topico: 2,
    pergunta:
      'Dois grupos de alunos, A e B, realizaram o mesmo teste. As notas médias foram 70 para ambos. O desvio padrão para o Grupo A foi 5 e para o Grupo B foi 10. Considere as seguintes afirmações:' +
      lista(
        'O Grupo A apresentou maior consistência nas notas do que o Grupo B.',
        'A variância do Grupo B é maior do que a do Grupo A.',
        'O coeficiente de variação do Grupo A é de aproximadamente 7,14% (5/70 * 100).',
      ) +
      '\n\nQuais afirmações estão corretas?',
    opcoes: AFIRMACOES,
    correta: 4,
    explicacao: t`I: desvio menor com a mesma média. II: $10^2 = 100 > 5^2 = 25$. III: $\frac{5}{70} \times 100 \approx 7{,}14\%$. Todas verdadeiras.`,
  },
  {
    topico: 6,
    pergunta:
      'Em uma pesquisa de mercado, 60% dos entrevistados usam o produto X, 40% usam o produto Y, e 20% usam ambos. Um analista está interessado nas seguintes probabilidades:' +
      lista(
        'A probabilidade de um entrevistado usar o produto X OU o produto Y é P(X) + P(Y) - P(X e Y) = 0,6 + 0,4 - 0,2 = 0,8.',
        'A probabilidade de um entrevistado usar o produto X, DADO que ele usa o produto Y, é P(X e Y) / P(Y) = 0,2 / 0,4 = 0,5.',
        'Os eventos "usar produto X" e "usar produto Y" são independentes, pois P(X e Y) = 0,2 é igual a P(X) * P(Y) = 0,6 * 0,4 = 0,24.',
      ) +
      '\n\nQuais afirmações estão corretas?',
    opcoes: AFIRMACOES,
    correta: 3,
    explicacao: t`I e II estão certas. III é falsa: $0{,}2 \neq 0{,}24$, então **não** são independentes. A própria afirmação se contradiz ao dizer que 0,2 "é igual" a 0,24. É o exemplo resolvido na lição do Tópico 6.`,
  },
  {
    topico: 2,
    pergunta: assercao(
      'Um gerente de produção está comparando dois fornecedores de matéria-prima, A e B, que entregam componentes com a mesma especificação de peso médio. Ele observa que o fornecedor A tem um desvio padrão de peso significativamente menor que o fornecedor B.',
      'O fornecedor A é preferível ao fornecedor B em termos de consistência do peso dos componentes.',
      'O desvio padrão é uma medida de dispersão que quantifica a variabilidade dos dados em torno da média, e um valor menor indica que os dados estão mais próximos da média, ou seja, são mais consistentes.',
    ),
    opcoes: ASSERCAO,
    correta: 0,
    explicacao: 'I é verdadeira (mesma média, desvio menor). II é verdadeira e é exatamente o motivo de I: desvio menor significa valores mais próximos da média.',
  },
  {
    topico: 6,
    pergunta: assercao(
      'Um analista de segurança cibernética está avaliando a probabilidade de duas falhas de sistema ocorrerem. Ele sabe que a ocorrência da Falha 1 (F1) pode influenciar a ocorrência da Falha 2 (F2).',
      'Se a probabilidade condicional P(F2|F1) for significativamente diferente de P(F2), então os eventos F1 e F2 não são independentes.',
      'A independência de eventos significa que a ocorrência de um evento não altera a probabilidade de ocorrência do outro, o que é matematicamente expresso como P(A|B) = P(A) ou P(B|A) = P(B).',
    ),
    opcoes: ASSERCAO,
    correta: 0,
    explicacao: t`II é a definição de independência pela condicional; I é consequência direta dela: se $P(F2 \mid F1) \neq P(F2)$, F1 muda a chance de F2. II justifica I.`,
  },
  {
    topico: 7,
    pergunta: assercao(
      'Em um estudo sobre o tempo de espera em uma fila de atendimento bancário, um pesquisador decide modelar o tempo de espera (em minutos) como uma variável aleatória contínua.',
      'Não é possível atribuir uma probabilidade não nula a um tempo de espera exato, como P(X=5 minutos) = 0, ao usar uma distribuição de probabilidade contínua.',
      'Para variáveis aleatórias contínuas, a probabilidade é definida como a área sob a Função Densidade de Probabilidade (FDP) em um intervalo, e a probabilidade de um ponto único em uma distribuição contínua é sempre zero, pois um ponto não tem largura.',
    ),
    opcoes: ASSERCAO,
    correta: 0,
    explicacao: 'I é verdadeira e II explica o porquê: probabilidade é área, e um ponto não tem largura.',
  },
  {
    topico: 8,
    pergunta: assercao(
      'Um cientista está realizando 15 experimentos independentes para testar a presença de um certo gene em amostras de DNA. A probabilidade de uma amostra conter o gene é de 0,2. Ele decide usar a Distribuição Binomial para calcular a probabilidade de encontrar exatamente 3 amostras com o gene.',
      'A Distribuição Binomial é a escolha apropriada para modelar o número de sucessos (amostras com o gene) neste cenário.',
      'A Distribuição Binomial é aplicável porque o experimento consiste em um número fixo de tentativas independentes (n=15), cada tentativa tem apenas dois resultados possíveis (presença ou ausência do gene), e a probabilidade de sucesso (p=0,2) é constante para cada tentativa.',
    ),
    opcoes: ASSERCAO,
    correta: 0,
    explicacao: t`II lista as 4 condições, que justificam I. Se quiser a conta: $P(3) = 455 \cdot 0{,}2^3 \cdot 0{,}8^{12} \approx 0{,}2501$ (exercício "Um gene em 15 pessoas" do Tópico 8).`,
  },
  {
    topico: 8,
    pergunta: assercao(
      'Um gerente de projetos está avaliando o risco de atraso em 5 projetos independentes. Ele sabe que a probabilidade de atraso para cada projeto é de 0,3. Ele também está ciente de que a variabilidade no tempo de conclusão é um fator crítico.',
      'O cálculo da probabilidade de exatamente 2 projetos atrasarem pode ser feito utilizando a Distribuição Binomial, e a variância do número de projetos atrasados pode ser usada para quantificar a dispersão.',
      'A Distribuição Binomial é adequada para eventos com um número fixo de tentativas independentes e dois resultados possíveis com probabilidade constante, e a variância (n*p*(1-p)) é uma medida de dispersão fundamental que indica o quão dispersos os resultados estão em torno da média, sendo relevante para a avaliação de risco.',
    ),
    opcoes: ASSERCAO,
    correta: 0,
    explicacao: t`I e II verdadeiras, e II justifica I. Os números: $P(2) = 10 \cdot 0{,}3^2 \cdot 0{,}7^3 = 0{,}3087$ e $\sigma^2 = 5 \cdot 0{,}3 \cdot 0{,}7 = 1{,}05$ (exercício "Projetos aprovados" do Tópico 8).`,
  },
]

const TABELA_Q2 = t`| $i$ | Classes | $x_i$ | $f_i$ | $F_i$ | $x_i f_i$ | $x_i^2$ | $f_i x_i^2$ |
|---|---|---|---|---|---|---|---|
| 1 | 0 ⊢ 2 | 1 | 1 | 1 | 1 | 1 | 1 |
| 2 | 2 ⊢ 4 | 3 | 9 | 10 | 27 | 9 | 81 |
| 3 | 4 ⊢ 6 | 5 | 10 | 20 | 50 | 25 | 250 |
| 4 | 6 ⊢ 8 | 7 | 6 | 26 | 42 | 49 | 294 |
| 5 | 8 ⊢ 10 | 9 | 4 | 30 | 36 | 81 | 324 |
| | | | **30** | | **156** | | **950** |`

export const parte2: (Exercicio & { topico: number })[] = [
  {
    id: 'lista-p2-q1',
    topico: 2,
    titulo: 'Desvio padrão a partir do CV',
    nivel: 'basico',
    fonte: 'Lista, Parte 2, questão 1',
    enunciado: 'Sabe-se que o coeficiente de variação de uma distribuição é 20 e a Média é igual a 20. Marque a alternativa correspondente ao desvio padrão da distribuição.',
    itens: [{ rotulo: 'Desvio padrão', resposta: { tipo: 'opcao', opcoes: ['0', '1', '2', '3', '4'], correta: 4, porQueNao: { 1: t`Você fez $\frac{20}{20}$. O CV está em %: $s = \frac{CV \cdot \bar{x}}{100}$.` } } }],
    dicas: [t`Parta de $CV = \frac{s}{\bar{x}} \times 100$ e isole $s$.`],
    solucao: t`$20 = \frac{s}{20} \times 100 \Rightarrow s = \frac{20 \times 20}{100} = 4$.

**Conferência.** $\frac{4}{20} \times 100 = 20\%$.`,
    metodo: 'Coeficiente de variação (ao contrário)',
  },
  {
    id: 'lista-p2-q2',
    topico: 3,
    titulo: 'Mediana, Q1 e desvio padrão de dados agrupados',
    nivel: 'intermediario',
    fonte: 'Lista, Parte 2, questão 2',
    enunciado: 'É dada a distribuição de frequência abaixo. Pede-se a Mediana, o Primeiro Quartil (Q1) e o Desvio Padrão.\n\n' + TABELA_Q2,
    itens: [
      { rotulo: 'Mediana', resposta: { tipo: 'numero', valor: 5, tolerancia: 0.01, exibir: t`$4 + \frac{(15 - 10) \cdot 2}{10} = 5$`, armadilhas: [{ valor: 3, explicacao: t`Você usou o $F_i$ da própria classe (20) como $F_{ant}$. O $F_{ant}$ é o acumulado da classe **anterior**: 10.` }] } },
      { rotulo: 'Q1', resposta: { tipo: 'numero', valor: 2 + (6.5 * 2) / 9, tolerancia: 0.01, exibir: t`$2 + \frac{(7{,}5 - 1) \cdot 2}{9} \approx 3{,}444$`, armadilhas: [{ valor: 2 + ((7.5 - 10) * 2) / 9, explicacao: t`Você usou o $F_i$ da própria classe (10). O $F_{ant}$ da classe $2 \vdash 4$ é 1.` }] } },
      {
        rotulo: 'Desvio padrão',
        resposta: {
          tipo: 'numero',
          valor: Math.sqrt(950 / 30 - 5.2 ** 2),
          tolerancia: 0.01,
          exibir: t`$\sqrt{\frac{950}{30} - 5{,}2^2} = \sqrt{4{,}6267} \approx 2{,}151$`,
          armadilhas: [
            { valor: 950 / 30 - 5.2 ** 2, explicacao: 'Essa é a variância. Falta a raiz.' },
            { valor: Math.sqrt((950 - 30 * 5.2 ** 2) / 29), explicacao: t`Você dividiu por $n - 1 = 29$. O professor divide por $\sum f_i = 30$.` },
          ],
        },
      },
    ],
    dicas: [
      t`Posição da mediana: $\frac{\sum f}{2} = 15$. Qual a primeira classe com $F_i \geq 15$?`,
      t`Posição de Q1: $\frac{\sum f}{4} = 7{,}5$. Qual a primeira classe com $F_i \geq 7{,}5$?`,
      t`Desvio: $\bar{x} = \frac{156}{30} = 5{,}2$; $s = \sqrt{\frac{950}{30} - 5{,}2^2}$.`,
    ],
    solucao: t`**Mediana.** Posição $\frac{30}{2} = 15$. A classe $4 \vdash 6$ é a primeira com $F_i \geq 15$ ($F_i = 20$). $l^* = 4$, $F_{ant} = 10$, $f^* = 10$, $h^* = 2$:
$$Md = 4 + \frac{(15 - 10) \cdot 2}{10} = 5$$

**Q1.** Posição $\frac{30}{4} = 7{,}5$. Classe $2 \vdash 4$ ($F_i = 10$). $l^* = 2$, $F_{ant} = 1$, $f^* = 9$:
$$Q_1 = 2 + \frac{(7{,}5 - 1) \cdot 2}{9} = 2 + \frac{13}{9} \approx 3{,}444$$

**Desvio padrão.** $\bar{x} = \frac{156}{30} = 5{,}2$.
$$s^2 = \frac{950}{30} - 5{,}2^2 = 31{,}6667 - 27{,}04 = 4{,}6267 \qquad s \approx 2{,}151$$

A tabela já traz as colunas $x_i f_i$ e $f_i x_i^2$ prontas: na prova, confira as somas antes de usar.`,
    metodo: 'Separatrizes e desvio padrão em dados agrupados',
  },
  {
    id: 'lista-p2-q3',
    topico: 2,
    titulo: 'Amplitude total',
    nivel: 'basico',
    fonte: 'Lista, Parte 2, questão 3',
    enunciado: 'Marque o valor que represente a amplitude total da distribuição do exercício 2 (classes de 0 ⊢ 2 até 8 ⊢ 10).',
    itens: [
      {
        rotulo: 'Amplitude total',
        resposta: {
          tipo: 'opcao',
          opcoes: ['8', '9', '10', '25', '30'],
          correta: 2,
          porQueNao: { 0: t`8 é a diferença entre os pontos médios extremos ($9 - 1$). Com classes, $AT = L_k - l_1$.`, 4: '30 é o total de dados (Σf), não a amplitude.' },
        },
      },
    ],
    dicas: [t`Com classes: $AT = L_k - l_1$, o limite superior da última classe menos o inferior da primeira.`],
    solucao: t`$AT = L_k - l_1 = 10 - 0 = 10$.`,
    metodo: 'Amplitude total com classes',
  },
  {
    id: 'lista-p2-q4',
    topico: 5,
    titulo: 'Códigos da agropecuária',
    nivel: 'avancado',
    fonte: 'Lista, Parte 2, questão 4',
    enunciado:
      'Os códigos dos produtos de uma agropecuária são formados com duas das letras A, B, C, D e E e três dos números 1, 2, 3, 4, 5, 6, 7, 8, 9. Em um código não há letras ou números repetidos. Assinale a probabilidade (aproximada) de se ter um código iniciado por uma vogal e terminado por um número par.',
    itens: [{ rotulo: 'Probabilidade', resposta: { tipo: 'opcao', opcoes: ['16%', '18%', '20%', '22%', '24%'], correta: 1 } }],
    dicas: ['Suponha que o código tenha as 2 letras primeiro e os 3 números depois (é o único jeito de "começar com vogal" e "terminar com número").', t`P(1ª letra vogal) $= \frac{2}{5}$; P(último algarismo par) $= \frac{4}{9}$. Letras e números são escolhidos de forma independente.`],
    solucao: t`$$P = \frac{2}{5} \times \frac{4}{9} = \frac{8}{45} \approx 0{,}178 \approx 18\%$$

Pela contagem: $\frac{2 \cdot 4 \cdot (8 \cdot 7 \cdot 4)}{(5 \cdot 4) \cdot (9 \cdot 8 \cdot 7)} = \frac{1792}{10\,080} = \frac{8}{45}$.

**Ambiguidade.** O enunciado não diz em que ordem ficam letras e números. A leitura "2 letras e depois 3 números" é a única em que a pergunta faz sentido. A resolução completa está no exercício "Códigos de produtos" do Tópico 5.`,
    metodo: 'Arranjo + eventos independentes',
  },
  {
    id: 'lista-p2-q5',
    topico: 4,
    titulo: 'Duas moedas',
    nivel: 'basico',
    fonte: 'Lista, Parte 2, questão 5',
    enunciado: 'Duas moedas são lançadas simultaneamente. Determine a probabilidade de:',
    itens: [
      { rotulo: 'a) Sair dois valores iguais', resposta: { tipo: 'numero', valor: 0.5, tolerancia: 0.002, exibir: '2/4 = 0,5', formato: 'decimal, fração ou %', armadilhas: [{ valor: 0.25, explicacao: 'Você contou só (cara, cara). Coroa-coroa também tem valores iguais.' }, { valor: 2 / 3, explicacao: 'Você usou 3 resultados ("duas caras", "duas coroas", "uma de cada"), que não são igualmente prováveis. Use os 4 pares: CC, CK, KC, KK.' }] } },
      { rotulo: 'b) Sair ao menos uma cara', resposta: { tipo: 'numero', valor: 0.75, tolerancia: 0.002, exibir: '1 − 1/4 = 3/4', formato: 'decimal, fração ou %', armadilhas: [{ valor: 0.5, explicacao: 'Você contou só "exatamente uma cara". "Ao menos uma" inclui duas caras.' }, { valor: 2 / 3, explicacao: 'Os 3 casos "0, 1 ou 2 caras" não são igualmente prováveis. Use os 4 pares.' }] } },
    ],
    dicas: ['Espaço amostral: S = {CC, CK, KC, KK}. Mesmo lançadas juntas, as moedas são distinguíveis.'],
    solucao: t`$S = \{CC, CK, KC, KK\}$, 4 resultados igualmente prováveis.

**a)** Iguais: {CC, KK}. $P = \frac{2}{4} = 0{,}5$.

**b)** Ao menos uma cara: {CC, CK, KC}. $P = \frac{3}{4} = 0{,}75$. Pelo complementar: $1 - P(KK) = 1 - \frac{1}{4}$.`,
    metodo: 'Probabilidade clássica e complementar',
  },
  {
    id: 'lista-p2-q6',
    topico: 4,
    titulo: 'O gerador de números',
    nivel: 'basico',
    fonte: 'Lista, Parte 2, questão 6',
    enunciado:
      'Suponha que programemos um gerador de números inteiros aleatórios perfeito (que gera todos os números em um intervalo de valores sem repetições) e o utilizamos para preencher um vetor de 8 posições (com números de 1 a 8). Qual é a probabilidade de o elemento na primeira posição ser o número 5 ou o número 6?',
    itens: [{ rotulo: 'Probabilidade', resposta: { tipo: 'numero', valor: 0.25, tolerancia: 0.002, exibir: '2/8 = 1/4 = 0,25', formato: 'decimal, fração ou %', armadilhas: [{ valor: 1 / 64, explicacao: 'Você multiplicou 1/8 × 1/8. "5 ou 6" na mesma posição são eventos exclusivos: some.' }, { valor: 0.125, explicacao: 'Essa é a chance de um número só. O 6 também serve.' }] } }],
    dicas: ['Na primeira posição, cada um dos 8 números tem a mesma chance de aparecer.', 'A primeira posição não pode ser 5 e 6 ao mesmo tempo: os eventos são mutuamente exclusivos.'],
    solucao: t`Cada número tem chance $\frac{1}{8}$ de estar na primeira posição. "5 ou 6" são exclusivos:
$$P = \frac{1}{8} + \frac{1}{8} = \frac{2}{8} = 0{,}25$$

**Pela contagem.** Há $8! = 40\,320$ vetores. Com 5 na primeira posição: $7! = 5040$; com 6: outros 5040. $\frac{10\,080}{40\,320} = \frac{1}{4}$.`,
    metodo: 'Eventos mutuamente exclusivos',
  },
  {
    id: 'lista-p2-q7',
    topico: 6,
    titulo: 'A linha 3 do código',
    nivel: 'avancado',
    fonte: 'Lista, Parte 2, questão 7',
    enunciado: `Considerando as comparações presentes no trecho de código abaixo, assinale a probabilidade de a linha 3 ser executada.

\`\`\`python
def questao7(x, y, z):
    if x == y or y == z:
        print("Passei aqui!")
\`\`\``,
    itens: [{ rotulo: 'Probabilidade', resposta: { tipo: 'opcao', opcoes: ['0%', '25%', '50%', '75%', '100%'], correta: 3, porQueNao: { 1: 'Essa seria a chance de as duas comparações serem verdadeiras ("and"). O código usa "or": basta uma.', 2: 'Essa é a chance de uma comparação só. Com "or", qualquer uma das duas serve.' } } }],
    dicas: ['Cada comparação dá verdadeiro ou falso. Quantas combinações existem para (x == y, y == z)?', 'A linha 3 só não roda quando as duas comparações são falsas.'],
    solucao: t`**Leitura esperada.** Cada comparação é verdadeira ou falsa, com chance igual, de forma independente. Há 4 combinações: (V, V), (V, F), (F, V), (F, F). O "or" executa a linha 3 em 3 delas:
$$P = 1 - P(\text{F e F}) = 1 - \frac{1}{2} \cdot \frac{1}{2} = \frac{3}{4} = 75\%$$

**Ambiguidade.** O enunciado não diz de onde vêm x, y e z. Se cada um puder valer $k$ valores igualmente prováveis, $P(x = y) = \frac{1}{k}$, e $P = 1 - \left(1 - \frac{1}{k}\right)^2$. Com $k = 2$ (valores binários) dá exatamente 75%, e as duas comparações são de fato independentes. Com muitos valores possíveis, a chance cairia perto de 0%. A alternativa 75% corresponde à leitura "verdadeiro ou falso, meio a meio", que é a única que bate com as opções.`,
    metodo: 'Complementar de "nenhum"',
  },
]
