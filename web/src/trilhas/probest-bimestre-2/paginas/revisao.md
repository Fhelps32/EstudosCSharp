## O que priorizar

A lista do professor declara os assuntos do bimestre: **Medidas de Dispersão e Variabilidade, Probabilidade, Distribuição de Probabilidades e Distribuição Binomial**. A classificação abaixo cruza isso com o peso de cada assunto na lista e nos exercícios das aulas.

| Prioridade | Tópicos | Por quê |
|---|---|---|
| **Fundamental** | 2 Dispersão · 3 Dados agrupados · 4 Probabilidade · 5 Contagem · 6 Regras · 7 Variáveis aleatórias · 8 Binomial | São os assuntos declarados na lista e respondem por quase todas as questões das Partes 1 e 2. |
| **Importante** | 1 Tabelas, média e separatrizes | Conteúdo do 1º bimestre, mas a questão 2 da Parte 2 pede mediana e Q1 (2 dos 10 pontos), e as fórmulas estão no formulário. |
| **Complementar** | União geral e condicional (fim do Tópico 6); FDP e FDA (fim do Tópico 7); regra de Sturges | Não estão nos slides, ou aparecem só como conceito. A lista cobra o vocabulário (questões 11, 27, 28, 32, 35, 37, 38), mas sem conta pesada. |

:::atencao O que ficou de fora, e por quê
**Distribuição Normal, Poisson, Exponencial e Uniforme** aparecem só como alternativas erradas (questão 4 da Parte 1). Não estão nos slides nem em nenhum exercício. **Probabilidade total e Bayes** não aparecem no material. Estudar esses assuntos agora tiraria tempo do que cai.
:::

## Formulário com as condições de uso

O formulário da prova traz as fórmulas, mas não diz **quando** usar cada uma. Esta é a versão comentada.

### Dispersão (Tópicos 2 e 3)

| Fórmula | Use quando | Cuidado |
|---|---|---|
| $AT = x_{máx} - x_{mín}$ | Dados brutos | Só olha os extremos: sensível a outliers. |
| $AT = L_k - l_1$ | Dados em classes | Limites das classes, não pontos médios. |
| $s^2 = \frac{\sum (x_i - \bar{x})^2}{n}$ | Dados brutos, poucos valores | O professor divide por $n$, não por $n - 1$. |
| $s^2 = \frac{\sum x_i^2}{n} - \bar{x}^2$ | Dados brutos, conta mais rápida | $\sum x_i^2 \neq (\sum x_i)^2$. |
| $s^2 = \frac{\sum f_i x_i^2}{\sum f_i} - \bar{x}^2$ | Tabela de frequências (com ou sem classes) | Com classes, $x_i = \frac{l_i + L_i}{2}$. É $f_i \cdot x_i^2$, não $(f_i x_i)^2$. |
| $s = \sqrt{s^2}$ | Sempre depois da variância | A variância tem unidade ao quadrado; o desvio, não. |
| $CV = \frac{s}{\bar{x}} \times 100$ | Comparar dispersão de conjuntos com médias ou unidades diferentes | Menor CV = mais regular. Resultado em %. |

### Média e separatrizes (Tópico 1)

| Fórmula | Use quando | Cuidado |
|---|---|---|
| $\bar{x} = \frac{\sum x_i f_i}{\sum f_i}$ | Tabela de frequências | Com classes, $x_i$ é o ponto médio. |
| $Md = l^* + \frac{\left(\frac{\sum f}{2} - F_{ant}\right) \cdot h^*}{f^*}$ | Mediana com classes | A classe é a primeira com $F_i \geq \frac{\sum f}{2}$; $F_{ant}$ é o acumulado da classe **anterior**. |
| $S_c = l^* + \frac{\left(\frac{c \sum f}{p} - F_{ant}\right) \cdot h^*}{f^*}$ | Quartis, decis, percentis | $\frac{c}{p}$: $Q_1 = \frac{1}{4}$, $Q_3 = \frac{3}{4}$, $D_9 = \frac{9}{10}$, $P_{10} = \frac{10}{100}$. |
| $k \cong 3{,}3 \cdot \log n + 1$; $h = \frac{AA}{k}$ | Montar classes (Sturges) | Arredonde $k$ para inteiro. |

### Probabilidade e contagem (Tópicos 4, 5 e 6)

| Fórmula | Use quando | Cuidado |
|---|---|---|
| $p(E) = \frac{n(E)}{n(S)}$ | Resultados **igualmente prováveis** | Dois dados: 36 pares ordenados, não 21. Somas de 2 a 12 não são equiprováveis. |
| Princípio multiplicativo | Etapas que acontecem juntas ("e") | Etapas alternativas ("ou") se somam. |
| $P_N = N!$ | Ordenar **todos** os $N$ elementos | $0! = 1$. |
| $A_{n,p} = \frac{n!}{(n-p)!}$ | Escolher $p$ de $n$, **ordem importa** (cargos, senhas, pódio) | Trocar a ordem gera resultado novo. |
| $C_{n,p} = \frac{n!}{p!\,(n-p)!}$ | Escolher $p$ de $n$, **ordem não importa** (grupos, comissões, mãos de cartas) | $C_{n,p} = \frac{A_{n,p}}{p!}$. |
| $1 = p(A) + p(B)$ | A e B complementares ("não", "nenhum", "pelo menos um") | Pelo menos um $= 1 - P(\text{nenhum})$. |
| $p(E) = p(A) + p(B)$ | "Ou" entre eventos **mutuamente exclusivos** | Se podem ocorrer juntos: $P(A) + P(B) - P(A \text{ e } B)$. |
| $p(E) = p(A) \times p(B)$ | "E" entre eventos **independentes** (com reposição) | Sem reposição: atualize a segunda probabilidade. |
| $P(A \mid B) = \frac{P(A \text{ e } B)}{P(B)}$ | "Dado que", "sabendo que" | Fora dos slides, mas na lista. |

### Variáveis aleatórias e binomial (Tópicos 7 e 8)

| Fórmula | Use quando | Cuidado |
|---|---|---|
| $\sum P(x) = 1$ e $0 \leq P(x) \leq 1$ | Verificar se é distribuição | As **duas** condições. |
| $\mu = E(x) = \sum x \cdot P(x)$ | Média de uma distribuição; valor esperado de um jogo | Não divide por nada. Ganho com sinal: perda é negativa. |
| $\sigma^2 = \sum x^2 P(x) - \mu^2$ | Variância de uma distribuição | Subtraia $\mu^2$, não $\mu$. |
| $P(X = x) = \frac{n!}{(n-x)!\,x!} \cdot p^x \cdot q^{n-x}$ | As 4 condições da binomial valem | $p$ vai com $x$; $q = 1 - p$ vai com $n - x$. |
| $\mu = np$; $\sigma = \sqrt{npq}$ | Média e desvio de uma binomial | $npq$ é a variância. |

## Qual método usar?

Na prova, a parte difícil é reconhecer o tipo de questão. Procure estas pistas no enunciado:

| O enunciado diz... | Pense em | Tópico |
|---|---|---|
| "mais regular", "mais consistente", "qual descartar", médias diferentes | CV (menor = mais regular) | 2 |
| tabela com classes e "desvio padrão" | Ponto médio + $\frac{\sum f x^2}{\sum f} - \bar{x}^2$ | 3 |
| "mediana", "quartil", "percentil" com classes | Posição, $F_{ant}$, fórmula da separatriz | 1 |
| "de quantas maneiras", "quantos códigos" | Contagem: a ordem importa? | 5 |
| cargos, posições, senhas, pódio | Arranjo | 5 |
| grupo, comissão, equipe, "retirar 3 bolas" (sem ordem) | Combinação | 5 |
| "não", "nenhum", "pelo menos um" | Complementar | 6 |
| "ou", eventos que não acontecem juntos | Soma | 6 |
| "e", com reposição, eventos independentes | Produto | 6 |
| "sem reposição", "consecutivamente" | Produto atualizado ou combinação | 5 e 6 |
| "dado que", "sabendo que" | Condicional | 6 |
| tabela de $x$ e $P(x)$; "valor esperado", "em média por aposta" | $\sum x P(x)$ | 7 |
| $n$ tentativas iguais e independentes, sucesso/fracasso, "exatamente $x$" | Binomial | 8 |
| "média e desvio padrão" de um número de sucessos | $np$ e $\sqrt{npq}$ | 8 |

:::dica Três perguntas antes de qualquer conta
1. **O que é o resultado?** Um número de uma tabela (dispersão), uma contagem (de quantas maneiras) ou uma probabilidade (entre 0 e 1)?
2. **A ordem importa?** Se trocar a ordem dá um resultado novo, é arranjo; se não, combinação.
3. **As etapas se influenciam?** Com reposição ou independentes: multiplique direto. Sem reposição: atualize.
:::

## Os erros que mais tiram ponto

| Erro | Como evitar |
|---|---|
| Dividir a variância por $n - 1$ | O professor usa $n$ (ou $\sum f_i$). |
| Esquecer a raiz no desvio padrão | Variância → raiz → desvio. Confira a unidade. |
| $(f_i x_i)^2$ no lugar de $f_i x_i^2$ | O quadrado é só do $x_i$. |
| Usar o $F_i$ da própria classe como $F_{ant}$ | $F_{ant}$ é o acumulado **anterior**. |
| Contar pares de dados sem ordem | (3, 4) e (4, 3) são resultados diferentes: 36 no total. |
| Arranjo onde é combinação (ou o contrário) | "Trocar a ordem muda o resultado?" |
| Somar onde é "e" e multiplicar onde é "ou" | "E" de independentes: produto. "Ou" de exclusivos: soma. |
| Tratar "sem reposição" como independente | Quantos sobraram de cada tipo? |
| Esquecer o "em qualquer ordem" | Duas cores diferentes: some as duas ordens. |
| Dividir $\sum x P(x)$ pelo número de valores | As probabilidades já são os pesos. |
| Perda com sinal positivo no valor esperado | Ganho líquido: $+$ prêmio menos aposta, $-$ aposta. |
| Esquecer $C_{n,x}$ na binomial | $p^x q^{n-x}$ é a chance de **uma** sequência. |
| Trocar os expoentes na binomial | $p$ com $x$ (sucessos), $q$ com $n - x$. |
| "Pelo menos 3" somando só o 3 | Inclua todos até $n$, ou use o complementar. |
| Arredondar no meio da conta | Guarde as casas decimais; arredonde só no fim. |

## Erratas e ambiguidades do material

Avisos do que, no material, está errado ou pode ser lido de mais de um jeito. Cada um também aparece no tópico onde o assunto é tratado.

| Onde | O quê | O que fazer |
|---|---|---|
| Aula 8 (Contagem), slide de ROMA | A lista de anagramas de 2 letras repete "ao" e esquece "oa". | São 12, como diz a fórmula $A_{4,2}$. |
| Aula 10, slide 19 | "probabilidade de exatamente **n** sucessos" | O certo é **x** sucessos. |
| Aula 10, acidentes aéreos | $\sigma = \sqrt{0{,}12}$ | O certo é $\sqrt{1{,}12} \approx 1{,}06$ ($npq = 7 \cdot 0{,}2 \cdot 0{,}8$). |
| Aula 10, tabela binomial | Vai só até $n = 4$. | Para $n$ maior, use a fórmula. |
| Aula 8a (PDF de probabilidade) | Anuncia complementares, independentes e exclusivos, mas termina na página 13. | Exclusivos e complementares estão no PPTX de regras (2 slides); independentes, só no formulário e nos exercícios. O Tópico 6 cobre os três. |
| Aula 7, tarefa | Os itens b e c aparecem fora de lugar no slide. | Resolvidos nos Tópicos 2 e 3, cada um com seu enunciado. |
| Exercícios de Probabilidades, Q3c | "uma carta de **outro**" | Leia "de **ouro**" (ouros). |
| Exercícios de Probabilidades, Q3 e Q4 | "uma de ouros e uma de paus", "uma figura e um número": sem dizer a ordem. | Os exercícios mostram as duas leituras. Na prova, escreva qual usou. |
| Moedas: slides × lista | Os slides usam k para cara; a lista usa C para cara e K para coroa. | Leia a legenda de cada questão. |
| Lista, Parte 2, Q4 | Não diz que as letras vêm antes dos números. | Só faz sentido com letras primeiro: 18%. |
| Lista, Parte 2, Q7 | Não diz de onde vêm x, y e z. | A resposta esperada (75%) supõe cada comparação verdadeira ou falsa meio a meio. |
| Lista, Parte 1, Q30 | Chama o desvio padrão de "mais robusto" que a amplitude. | No sentido de "usa todos os dados"; a resposta esperada é I, II e III. |

## Na véspera

:::resumo Checklist
- Sei calcular $s^2$, $s$ e $CV$ de dados brutos e de tabela, dividindo por $n$.
- Sei achar a classe da mediana e do $Q_1$ pela $F_i$ e aplicar a fórmula.
- Sei montar o espaço amostral de dois dados e de duas ou três moedas.
- Decido arranjo × combinação perguntando se a ordem importa.
- Uso complementar para "pelo menos um" e "nenhum".
- Sei a diferença entre com e sem reposição.
- Calculo $\mu$ e $\sigma^2$ de uma tabela de $x$ e $P(x)$, e o valor esperado de um jogo com sinal.
- Reconheço as 4 condições da binomial e aplico $P(X = x)$, $np$ e $\sqrt{npq}$.
- Fiz o simulado e revi as questões que errei.
:::
