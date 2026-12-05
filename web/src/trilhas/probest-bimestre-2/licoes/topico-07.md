## De resultados para números

Até aqui, os resultados de um experimento eram coisas: "cara", "ás de copas", "(2, 5)". Para fazer contas com eles (média, variância), precisamos transformá-los em **números**. É isso que uma variável aleatória faz.

:::definicao Variável aleatória (Aula 9)
Uma **variável aleatória** (geralmente escrita $X$) associa um valor numérico a cada resultado de um experimento aleatório. "Aleatória" porque, em geral, só conhecemos o valor **depois** que o experimento acontece.

Exemplos do professor: o número de alunos presentes na aula; o resultado de um dado; a altura de um homem adulto escolhido ao acaso; quantos, entre 7 homens escolhidos, pesam mais de 80 kg ($x = 0, 1, \dots, 7$).
:::

Notação: $X$ maiúsculo é a variável; $x$ minúsculo é um valor que ela pode assumir. $P(X = 2)$ se lê "probabilidade de a variável valer 2".

## Discreta ou contínua

| | Discreta | Contínua |
|---|---|---|
| Valores | Finitos ou enumeráveis (dá para listar: 0, 1, 2, ...) | Qualquer valor num intervalo |
| Origem típica | **Contagem** | **Medição** |
| Exemplos | Nº de chamadas por hora, nº de caras, nº de peças defeituosas | Altura, tempo de espera, tempo de vida de um componente |
| A probabilidade fica em... | Cada valor: $P(X = x)$ | Intervalos: área sob a curva |

:::intuicao O teste rápido
Pergunte: "isso se **conta** ou se **mede**?". Chamadas se contam (discreta). Tempo se mede (contínua). Entre 2 e 3 chamadas não existe "2,5 chamadas"; entre 2 e 3 minutos existem infinitos tempos.
:::

## Distribuição de probabilidade

Quando conhecemos **todos** os valores possíveis de uma variável e a probabilidade de cada um, temos uma **distribuição de probabilidade**. Ela é uma função: a cada valor $x$, associa $P(X = x) = f(x)$.

O exemplo da Aula 9: uma empresa aérea tem 20% das linhas domésticas. Escolhendo 7 acidentes ao acaso, $X$ = quantos foram com essa empresa.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $P(X = x)$ | 0,210 | 0,367 | 0,275 | 0,115 | 0,029 | 0,004 | 0+ | 0+ |

("0+" quer dizer um valor positivo, mas tão pequeno que arredonda para zero.)

:::definicao Condições necessárias (Aula 9)
Toda distribuição de probabilidade precisa satisfazer:
1. $\sum P(x) = 1$ (a soma de todas as probabilidades é 1);
2. $0 \leq P(x) \leq 1$ para todo $x$.

Se uma das duas falhar, a função **não** pode ser uma distribuição de probabilidade.
:::

:::exemplo Verificar se uma função é distribuição (Aula 9)
**1. Enunciado.** Verifique se $f(x) = \dfrac{x + 3}{15}$, para $x = 1, 2, 3$, pode ser a distribuição de probabilidade de uma variável aleatória.

**2. Dados.** A função e os valores possíveis de $x$.

**3. O que se pede.** Decidir se as duas condições valem.

**4. Conceito.** Condições necessárias de uma distribuição.

**5. Por que este método.** É a definição: basta testar as duas condições.

**6. Cálculo.**
- $f(1) = \frac{4}{15}$, $f(2) = \frac{5}{15}$, $f(3) = \frac{6}{15}$: todos entre 0 e 1.
- Soma: $\frac{4 + 5 + 6}{15} = \frac{15}{15} = 1$.

**7. Resultado.** Sim, pode ser uma distribuição de probabilidade.

**8. Interpretação.** O valor 3 é o mais provável ($40\%$), o 1 o menos provável (cerca de $26{,}7\%$).

**Outro caminho.** Se a função fosse $f(x) = \frac{x}{15}$ nos mesmos valores, a soma daria $\frac{6}{15} \neq 1$: não seria distribuição.
:::

### Quatro moedas

O outro exemplo da Aula 9: lançar uma moeda equilibrada 4 vezes. São $2^4 = 16$ sequências igualmente prováveis. Contando o número de caras em cada uma:

| Nº de caras ($x$) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $P(X = x)$ | $\frac{1}{16}$ | $\frac{4}{16}$ | $\frac{6}{16}$ | $\frac{4}{16}$ | $\frac{1}{16}$ |

O professor mostra que a função é $f(x) = \dfrac{4!}{x!\,(4 - x)!} \cdot \dfrac{1}{16}$, ou seja, $C_{4,x} / 16$. (No slide, **k é cara e c é coroa**. Na lista, as letras se invertem: C é cara e K é coroa. Leia a legenda de cada questão.)

Com a tabela, probabilidades de **intervalos** são somas:
- Ao menos 3 caras: $P(X \geq 3) = \frac{4 + 1}{16} = \frac{5}{16}$.
- Até 1 cara: $P(X \leq 1) = \frac{1 + 4}{16} = \frac{5}{16}$.
- De 1 até 3 caras: $P(1 \leq X \leq 3) = \frac{4 + 6 + 4}{16} = \frac{14}{16}$.

:::erro Errar a fronteira do intervalo
"Ao menos 3" **inclui** o 3 ($X \geq 3$). "Mais de 3" **não inclui** ($X > 3$, ou seja, só o 4). "Até 1" inclui o 1. Escreva a desigualdade antes de somar.
:::

## Média, variância e desvio padrão de uma distribuição

As fórmulas são as mesmas ideias do tópico 3, trocando a frequência relativa pela probabilidade:

:::definicao Fórmulas da Aula 9
$$\mu = \sum x \cdot P(x)$$

$$\sigma^2 = \sum \left[(x - \mu)^2 \cdot P(x)\right] \qquad\text{ou}\qquad \sigma^2 = \left[\sum x^2 \cdot P(x)\right] - \mu^2$$

$$\sigma = \sqrt{\sigma^2}$$

**Condição**: os $P(x)$ formam uma distribuição (somam 1). Não se divide por $n$: as probabilidades já fazem o papel de "peso".
:::

:::exemplo Média e desvio padrão dos acidentes (Aula 9)
**1. Enunciado.** Na distribuição dos acidentes com a empresa aérea (tabela acima), calcule a média, a variância e o desvio padrão.

**2. Dados.** A tabela de $x$ e $P(x)$; $6$ e $7$ têm probabilidade desprezível.

**3. O que se pede.** $\mu$, $\sigma^2$ e $\sigma$.

**4. Conceito.** Média e variância de uma distribuição de probabilidade discreta.

**5. Por que este método.** Temos a distribuição completa; as fórmulas da Aula 9 se aplicam direto.

**6. Cálculo.**

| $x$ | $P(x)$ | $x \cdot P(x)$ | $x^2$ | $x^2 \cdot P(x)$ |
|---|---|---|---|---|
| 0 | 0,210 | 0,000 | 0 | 0,000 |
| 1 | 0,367 | 0,367 | 1 | 0,367 |
| 2 | 0,275 | 0,550 | 4 | 1,100 |
| 3 | 0,115 | 0,345 | 9 | 1,035 |
| 4 | 0,029 | 0,116 | 16 | 0,464 |
| 5 | 0,004 | 0,020 | 25 | 0,100 |
| | **1** | **1,398** | | **3,066** |

- $\mu = 1{,}398$ acidentes.
- $\sigma^2 = 3{,}066 - 1{,}398^2 = 3{,}066 - 1{,}954 = 1{,}1116$ acidentes².
- $\sigma = \sqrt{1{,}1116} \approx 1{,}05$ acidentes.

**7. Resultado.** $\mu \approx 1{,}4$; $\sigma^2 \approx 1{,}11$; $\sigma \approx 1{,}05$.

**8. Interpretação.** De cada 7 acidentes escolhidos ao acaso, em média 1,4 são com essa empresa, com uma variação típica de cerca de 1 acidente para mais ou para menos.

**Outro caminho.** Essa distribuição é uma **binomial** com $n = 7$ e $p = 0{,}2$ (tópico 8). Pelos atalhos, $\mu = np = 1{,}4$ e $\sigma = \sqrt{npq} = \sqrt{1{,}12} \approx 1{,}06$. A pequena diferença vem do arredondamento das probabilidades da tabela.
:::

:::erro Dividir pelo número de valores
$\mu = \sum x \cdot P(x)$, **sem** dividir por nada. Somar os $x$ e dividir por 8 (como numa média simples) ignora que uns valores são muito mais prováveis que outros. É a alternativa errada mais comum na questão 7 da lista.
:::

## Valor esperado (esperança)

:::definicao Valor esperado
$$E(x) = \sum x \cdot P(x)$$

É a mesma conta da média $\mu$. Representa o valor médio **a longo prazo**, se o experimento fosse repetido muitas vezes. Não precisa ser um valor possível: jogando uma moeda 5 vezes, o número esperado de caras é 2,5.
:::

:::exemplo O jogo dos três algarismos (Aula 9)
**1. Enunciado.** Num jogo, escolhem-se 3 algarismos de 0 a 9 e um número é sorteado. A aposta é de 1,00 e o prêmio, de 500,00 (ganho líquido de 499,00). Qual o valor esperado do ganho para quem aposta 1,00?

**2. Dados.** Ganho $x = 499$ se acertar; $x = -1$ se errar.

**3. O que se pede.** $E(x)$.

**4. Conceito.** Valor esperado de uma variável que é o ganho (ou perda) em dinheiro.

**5. Por que este método.** Queremos o resultado médio de longo prazo de uma aposta.

**6. Cálculo.**
- Há $10 \times 10 \times 10 = 1000$ números possíveis (000 a 999). $P(\text{ganhar}) = \frac{1}{1000} = 0{,}001$; $P(\text{perder}) = 0{,}999$.
- $E(x) = 499 \times 0{,}001 + (-1) \times 0{,}999 = 0{,}499 - 0{,}999 = -0{,}50$.

**7. Resultado.** $E(x) = -0{,}50$.

**8. Interpretação.** A longo prazo, o apostador perde, em média, 50 centavos a cada 1,00 apostado. O valor esperado negativo é a "margem da casa".

**Outro caminho.** Pense em 1000 apostas: gasta 1000,00 e, em média, ganha um prêmio de 500,00. Prejuízo de 500,00 em 1000 apostas: 0,50 por aposta.
:::

:::erro Esquecer o sinal da perda
Perder é ganhar $-1$. Escrever a perda como $+1$ dá $E = 0{,}499 + 0{,}999 = 1{,}498$: um jogo que daria lucro a quem aposta, o que não faz sentido para uma loteria. Defina $x$ como o **ganho líquido** de cada resultado, com sinal: $+499$ ou $-1$.
:::

## Variáveis contínuas: FMP, FDP e FDA

Os slides tratam só de variáveis discretas, mas a Parte 1 da lista cobra o **vocabulário** das contínuas (questões 3, 11, 28, 32 e 38). Não há contas, só conceitos:

| Sigla | Nome | Para quê |
|---|---|---|
| FMP | Função Massa de Probabilidade | **Discreta**: dá $P(X = x)$ para cada valor (é a "tabela" da distribuição). |
| FDP | Função Densidade de Probabilidade | **Contínua**: uma curva $f(x) \geq 0$; a probabilidade de um **intervalo** é a **área** sob a curva; a área total é 1. |
| FDA | Função de Distribuição Acumulada | Qualquer tipo: $F(x) = P(X \leq x)$, a probabilidade acumulada até $x$. |

:::atencao Ponto único tem probabilidade zero (contínua)
Numa variável contínua, $P(X = 5) = 0$: um ponto não tem largura, então a área sobre ele é zero. Só intervalos têm probabilidade positiva. Por isso, para contínuas, $P(a \leq X \leq b) = P(a < X < b)$. Isso **não** vale para discretas.
:::

:::resumo Para levar para a prova
- Variável aleatória: número associado a cada resultado. Discreta (conta) ou contínua (mede).
- Distribuição válida: $\sum P(x) = 1$ e $0 \leq P(x) \leq 1$.
- $\mu = E(x) = \sum x P(x)$; $\sigma^2 = \sum x^2 P(x) - \mu^2$; $\sigma = \sqrt{\sigma^2}$.
- Discreta → FMP; contínua → FDP (área = probabilidade, ponto = 0); acumulada → FDA.
:::
