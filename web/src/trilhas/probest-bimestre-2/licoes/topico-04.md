## Experimento aleatório

Um experimento é **aleatório** quando, repetido nas mesmas condições, pode dar resultados diferentes, e não dá para prever qual sairá. Lançar um dado, sortear uma carta, ver se uma peça sai defeituosa, gerar um número aleatório num programa.

A probabilidade não diz **qual** resultado vai sair. Ela diz **com que frequência** cada resultado tende a sair se o experimento for repetido muitas vezes.

:::intuicao A ideia
Dizer que a probabilidade de sair 6 num dado é $\frac{1}{6}$ não quer dizer que em 6 lançamentos sai exatamente um 6. Quer dizer que, em milhares de lançamentos, cerca de um sexto deles dá 6.
:::

## Espaço amostral e eventos

:::definicao Os nomes da Aula 8
- **Espaço amostral** ($S$): o conjunto de **todos** os resultados possíveis. Num dado, $S = \{1, 2, 3, 4, 5, 6\}$ e $n(S) = 6$.
- **Evento**: qualquer subconjunto de $S$, ou seja, um grupo de resultados que nos interessa. "Sair par" é o evento $A = \{2, 4, 6\}$, com $n(A) = 3$.
- **Evento elementar**: tem um único resultado. "Sair 5" $= \{5\}$.
- **Evento certo**: é o próprio $S$; acontece sempre. "Sair um número de 1 a 6".
- **Evento impossível**: é o conjunto vazio $\varnothing$; nunca acontece. "Sair 7".
:::

## A definição clássica de probabilidade

$$P(A) = \frac{n(A)}{n(S)} = \frac{\text{casos favoráveis}}{\text{casos possíveis}}$$

:::definicao Condição de uso
A fórmula só vale se **todos os resultados de $S$ forem igualmente prováveis** (espaço *equiprovável*): dado honesto, moeda não viciada, sorteio ao acaso. Com uma moeda viciada (cara 0,6, coroa 0,4), $P(\text{cara}) \neq \frac{1}{2}$, mesmo havendo 2 resultados.
:::

Consequências diretas:
- $0 \leq P(A) \leq 1$ (nunca negativa, nunca maior que 1).
- $P(S) = 1$ (evento certo) e $P(\varnothing) = 0$ (evento impossível).
- Pode ser escrita como fração ($\frac{1}{4}$), decimal ($0{,}25$) ou porcentagem ($25\%$). As três formas são iguais.

Três questões da Parte 1 da lista são aplicação direta:

| Questão | Experimento | $n(A)$ | $n(S)$ | $P$ |
|---|---|---|---|---|
| 2 | Dado: sair par | 3 (2, 4, 6) | 6 | $\frac{3}{6} = \frac{1}{2}$ |
| 6 | Urna com 3 vermelhas e 7 azuis: sair vermelha | 3 | 10 | $\frac{3}{10}$ |
| 10 | Baralho: sair copas | 13 | 52 | $\frac{13}{52} = \frac{1}{4}$ |

## Dois dados: o espaço amostral de 36 resultados

Quando o experimento tem duas etapas (dois dados, ou um dado lançado duas vezes), cada resultado é um **par ordenado** $(a, b)$. Pelo princípio multiplicativo (tópico 5), são $6 \times 6 = 36$ pares, todos igualmente prováveis.

| | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| **1** | 2 | 3 | 4 | 5 | 6 | 7 |
| **2** | 3 | 4 | 5 | 6 | 7 | 8 |
| **3** | 4 | 5 | 6 | 7 | 8 | 9 |
| **4** | 5 | 6 | 7 | 8 | 9 | 10 |
| **5** | 6 | 7 | 8 | 9 | 10 | 11 |
| **6** | 7 | 8 | 9 | 10 | 11 | 12 |

(Cada casa mostra a soma dos dois dados: linha = primeiro dado, coluna = segundo.)

:::erro Contar as somas, e não os pares
As somas possíveis são 2, 3, ..., 12: são 11 valores, mas **não** são igualmente prováveis. A soma 2 só acontece de um jeito, $(1, 1)$; a soma 7 acontece de seis jeitos. Por isso $P(\text{soma } 7) = \frac{6}{36}$, e não $\frac{1}{11}$. O espaço equiprovável é o dos **36 pares**.
:::

:::erro Contar (1, 2) e (2, 1) como um só
Mesmo que os dados sejam lançados "ao mesmo tempo", eles são dois objetos diferentes. O resultado "1 no primeiro e 2 no segundo" é diferente de "2 no primeiro e 1 no segundo". Pense nos dados com cores diferentes.
:::

:::exemplo Soma dos dois dados igual a 7
**1. Enunciado.** Dois dados são lançados. Qual a probabilidade de a soma ser 7?

**2. Dados.** Dois dados honestos de 6 faces.

**3. O que se pede.** $P(\text{soma} = 7)$.

**4. Conceito.** Probabilidade clássica em espaço amostral de pares ordenados.

**5. Por que este método.** Os 36 pares são igualmente prováveis, então vale $P = \frac{n(A)}{n(S)}$.

**6. Cálculo.**
- $n(S) = 6 \times 6 = 36$.
- $A = \{(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)\}$, então $n(A) = 6$ (é a diagonal da tabela).
- $P(A) = \dfrac{6}{36} = \dfrac{1}{6}$.

**7. Resultado.** $P = \frac{1}{6} \approx 0{,}1667 \approx 16{,}67\%$.

**8. Interpretação.** O 7 é a soma mais provável: nenhuma outra soma aparece em 6 casas da tabela.

**Outro caminho.** Pense em etapas: qualquer que seja o primeiro dado, existe exatamente um valor do segundo que completa 7. Então a probabilidade é $1 \times \frac{1}{6} = \frac{1}{6}$.
:::

:::exemplo Os dois números pares
**1. Enunciado.** Um dado é lançado duas vezes. Qual a probabilidade de saírem dois números pares?

**2. Dados.** Dado honesto; 2 lançamentos.

**3. O que se pede.** $P(\text{par no 1º e par no 2º})$.

**4. Conceito.** Contagem de pares favoráveis (ou produto de etapas independentes, tópico 6).

**5. Por que este método.** Os 36 pares são equiprováveis; basta contar os favoráveis.

**6. Cálculo.**
- Primeiro lançamento par: 3 opções (2, 4, 6). Segundo: 3 opções. Pares favoráveis: $3 \times 3 = 9$.
- $P = \dfrac{9}{36} = \dfrac{1}{4}$.

**7. Resultado.** $P = \frac{1}{4} = 0{,}25 = 25\%$.

**8. Interpretação.** Um em cada quatro lançamentos duplos dá dois pares.

**Outro caminho.** $P(\text{par}) \times P(\text{par}) = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$, pela regra dos eventos independentes (tópico 6).
:::

## Montando o espaço amostral sem errar

1. **Descreva um resultado completo** do experimento. Um dado: um número. Dois dados: um par. Três moedas: uma sequência como (cara, coroa, cara).
2. **Conte** quantos resultados existem, com o princípio multiplicativo (tópico 5) ou listando.
3. **Confira se são equiprováveis.** Se não forem, a fórmula $\frac{n(A)}{n(S)}$ não vale direto.
4. **Conte os favoráveis** usando a mesma descrição do passo 1.

:::dica "Menores que 3" e "maiores ou iguais a 3"
Leia os sinais com cuidado. "Menor que 3" é $\{1, 2\}$ (o 3 fica de fora); "maior ou igual a 3" é $\{3, 4, 5, 6\}$ (o 3 entra). Os dois juntos cobrem o dado inteiro: são eventos **complementares** (tópico 6).
:::

:::resumo Para levar para a prova
- $P(A) = \frac{n(A)}{n(S)}$, só com resultados igualmente prováveis.
- $0 \leq P \leq 1$; $P(S) = 1$; $P(\varnothing) = 0$.
- Dois dados: 36 pares ordenados. Conte pares, não somas.
- Fração, decimal e porcentagem são formas da mesma resposta.
:::
