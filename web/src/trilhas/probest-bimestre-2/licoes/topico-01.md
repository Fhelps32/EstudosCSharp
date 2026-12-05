## Por que começar pela tabela

Quase todas as contas do bimestre partem de uma **tabela de frequências**. A variância da Aula 7, a mediana e o quartil da questão 2 da Parte 2 da lista: em todos, o primeiro passo é montar (ou ler) a tabela com as colunas certas. Quem domina a tabela faz o resto no automático.

Este tópico é revisão do primeiro bimestre, mas está aqui por um motivo concreto: **a lista do professor pede mediana e primeiro quartil de uma distribuição com classes**, e o formulário da prova traz as fórmulas de $Md$ e $S_c$.

:::intuicao A ideia
Uma tabela de frequências é um resumo: em vez de escrever 40 alturas uma a uma, você diz "4 pessoas têm entre 150 e 154 cm, 9 entre 154 e 158...". Você perde o valor exato de cada pessoa, mas ganha uma visão do todo. Por isso, nas contas com classes, cada classe é representada pelo seu **ponto médio** $x_i$.
:::

## As colunas da tabela

Considere a distribuição de alturas (em cm) usada pelo professor na Aula 7:

| $i$ | Classes | $f_i$ |
|---|---|---|
| 1 | 150 ⊢ 154 | 4 |
| 2 | 154 ⊢ 158 | 9 |
| 3 | 158 ⊢ 162 | 11 |
| 4 | 162 ⊢ 166 | 8 |
| 5 | 166 ⊢ 170 | 5 |
| 6 | 170 ⊢ 174 | 3 |

O símbolo $\vdash$ (na lista aparece como `|--`) quer dizer: **inclui o limite inferior e exclui o superior**. Uma altura de exatamente 154 cm entra na classe 2, não na 1.

:::definicao As colunas, com a notação do professor
- $l_i$ e $L_i$: limite inferior e superior da classe $i$.
- $h_i = L_i - l_i$: amplitude da classe. Aqui, $h = 4$.
- $x_i = \dfrac{l_i + L_i}{2}$: ponto médio, o "representante" da classe.
- $f_i$: frequência simples (quantos dados caem na classe). $n = \sum f_i$.
- $F_i = \sum_{j=1}^{i} f_j$: frequência **acumulada** (quantos dados há até o fim da classe $i$).
- $fr_i = \dfrac{f_i}{\sum f_i}$ e $Fr_i = \dfrac{F_i}{\sum f_i}$: as versões relativas (proporções).

Para montar classes a partir dos dados brutos: $AA = L_{max} - l_{min}$ (amplitude amostral), $k \cong 3{,}3 \cdot \log n + 1$ (número de classes, regra de Sturges) e $h = \dfrac{AA}{k}$.
:::

Completando a tabela:

| $i$ | Classes | $x_i$ | $f_i$ | $F_i$ | $x_i f_i$ |
|---|---|---|---|---|---|
| 1 | 150 ⊢ 154 | 152 | 4 | 4 | 608 |
| 2 | 154 ⊢ 158 | 156 | 9 | 13 | 1404 |
| 3 | 158 ⊢ 162 | 160 | 11 | 24 | 1760 |
| 4 | 162 ⊢ 166 | 164 | 8 | 32 | 1312 |
| 5 | 166 ⊢ 170 | 168 | 5 | 37 | 840 |
| 6 | 170 ⊢ 174 | 172 | 3 | 40 | 516 |
| | | | **40** | | **6440** |

:::dica Confira a tabela antes de seguir
O último $F_i$ tem que ser igual a $\sum f_i$. Se não bater, você errou uma soma, e todas as contas seguintes vão sair erradas.
:::

## Média

$$\bar{x} = \frac{\sum x_i}{n} \quad \text{(dados brutos)} \qquad\qquad \bar{x} = \frac{\sum x_i f_i}{\sum f_i} \quad \text{(tabela)}$$

Na tabela, cada ponto médio "vale" tantas vezes quanto a sua frequência. Por isso multiplicamos $x_i$ por $f_i$ antes de somar.

$$\bar{x} = \frac{6440}{40} = 161 \text{ cm}$$

:::erro Dividir pelo número de classes
$\sum x_i f_i$ se divide por $\sum f_i$ (o total de dados, 40), e **não** por 6 (o número de classes). Dividir por 6 dá 1073,3 cm: uma "altura média" de dez metros. Sempre pergunte se o resultado faz sentido.
:::

## Mediana: o valor do meio

A mediana divide os dados ordenados em duas metades: 50% abaixo, 50% acima.

**Dados brutos**: ordene. Se $n$ for ímpar, a mediana é o valor central; se for par, a média dos dois centrais.

**Tabela com classes**: use a fórmula do formulário.

$$Md = l_i^* + \frac{\left[\left(\dfrac{\sum f_i}{2}\right) - F_{ant}\right] \times h_i^*}{f_i^*}$$

O asterisco marca a **classe mediana**: a primeira classe cujo $F_i$ alcança $\dfrac{\sum f_i}{2}$. $F_{ant}$ é o $F$ da classe **anterior** a ela.

:::intuicao Por que a fórmula funciona
Ela supõe que os dados estão espalhados de maneira uniforme dentro da classe. Se faltam 7 dados para chegar à metade e a classe tem 11 dados em 4 cm, você anda $\frac{7}{11}$ da largura da classe: $\frac{7}{11} \cdot 4 \approx 2{,}55$ cm a partir do limite inferior.
:::

:::exemplo Mediana das alturas
**1. Enunciado.** Calcule a mediana da distribuição de alturas acima.

**2. Dados.** $\sum f_i = 40$; classes de amplitude $h = 4$; coluna $F_i$: 4, 13, 24, 32, 37, 40.

**3. O que se pede.** O valor que deixa 50% das alturas abaixo dele.

**4. Conceito.** Mediana para dados agrupados em classes.

**5. Por que este método.** Os dados estão em classes: não sabemos os valores individuais, então usamos a interpolação da fórmula de $Md$.

**6. Cálculo.**
- Posição da mediana: $\frac{\sum f_i}{2} = \frac{40}{2} = 20$.
- Classe mediana: a primeira com $F_i \geq 20$. Classe 1 tem $F = 4$, classe 2 tem $F = 13$, classe 3 tem $F = 24 \geq 20$. É a classe 3: $158 \vdash 162$.
- Então $l^* = 158$, $F_{ant} = 13$ (da classe 2), $f^* = 11$, $h^* = 4$.
- $Md = 158 + \dfrac{(20 - 13) \times 4}{11} = 158 + \dfrac{28}{11} = 158 + 2{,}545 = 160{,}545$

**7. Resultado.** $Md \approx 160{,}55$ cm.

**8. Interpretação.** Metade das pessoas mede menos de 160,55 cm. Como a média (161) e a mediana estão muito próximas, a distribuição é quase simétrica.

**Outro caminho.** Conferência rápida: a mediana tem que cair dentro da classe mediana (entre 158 e 162). Caiu. Se tivesse saído 165, você saberia que errou.
:::

## Separatrizes: quartis, decis e percentis

A mediana corta os dados ao meio. As **separatrizes** generalizam a ideia: cortam em 4 (quartis), 10 (decis) ou 100 (percentis) partes. O formulário traz uma fórmula só:

$$S_c = l_i^* + \frac{\left[\left(\dfrac{c \sum f_i}{p}\right) - F_{ant}\right] \times h_i^*}{f_i^*}$$

- $p$ é em quantas partes você corta: $p = 4$ para quartis, $p = 10$ para decis, $p = 100$ para percentis.
- $c$ é qual corte você quer: $Q_1$ tem $c = 1$, $Q_3$ tem $c = 3$, $D_9$ tem $c = 9$, $P_{90}$ tem $c = 90$.
- A mediana é o caso $c = 2$, $p = 4$ (ou $c = 1$, $p = 2$): $Md = Q_2 = D_5 = P_{50}$.

:::exemplo Primeiro e terceiro quartis das alturas
**1. Enunciado.** Calcule $Q_1$ e $Q_3$ da distribuição de alturas.

**2. Dados.** $\sum f_i = 40$; $F_i$: 4, 13, 24, 32, 37, 40; $h = 4$.

**3. O que se pede.** Os valores que deixam 25% e 75% dos dados abaixo.

**4. Conceito.** Separatriz $S_c$ com $p = 4$.

**5. Por que este método.** Dados em classes; a fórmula de separatriz é a mesma da mediana trocando a posição.

**6. Cálculo.**
- $Q_1$: posição $\frac{1 \cdot 40}{4} = 10$. Primeira classe com $F \geq 10$: classe 2 ($154 \vdash 158$, $F = 13$). $F_{ant} = 4$, $f^* = 9$.
  $Q_1 = 154 + \dfrac{(10 - 4) \times 4}{9} = 154 + 2{,}667 = 156{,}667$
- $Q_3$: posição $\frac{3 \cdot 40}{4} = 30$. Primeira classe com $F \geq 30$: classe 4 ($162 \vdash 166$, $F = 32$). $F_{ant} = 24$, $f^* = 8$.
  $Q_3 = 162 + \dfrac{(30 - 24) \times 4}{8} = 162 + 3 = 165$

**7. Resultado.** $Q_1 \approx 156{,}67$ cm e $Q_3 = 165$ cm.

**8. Interpretação.** Um quarto das pessoas mede menos de 156,67 cm; três quartos medem menos de 165 cm. Os 50% centrais estão entre esses dois valores.

**Outro caminho.** A diferença $Q_3 - Q_1 = 8{,}33$ cm é a **amplitude interquartil**, uma medida de dispersão que aparece na lista (questões 25 e 26).
:::

:::erro Pegar o F da própria classe em vez do anterior
$F_{ant}$ é a acumulada **até o fim da classe anterior**. Usar o $F$ da própria classe mediana dá um número negativo no colchete (no exemplo, $20 - 24 = -4$) e uma mediana abaixo do limite inferior da classe, o que é impossível.
:::

:::erro Escolher a classe pela frequência simples
A classe mediana é escolhida pela coluna $F_i$ (acumulada), e não pela maior $f_i$. A classe com mais dados é a **classe modal**, outra coisa.
:::

## Amplitude interquartil

$$AIQ = Q_3 - Q_1$$

É uma medida de dispersão que olha só para os 50% centrais dos dados. Por isso **não é afetada por valores extremos**: se a pessoa mais alta medisse 2,10 m em vez de 1,73 m, $Q_1$ e $Q_3$ não mudariam.

:::resumo Para levar para a prova
- Monte a tabela com $x_i$, $f_i$, $F_i$ e $x_i f_i$; confira que o último $F_i$ é igual a $\sum f_i$.
- Média em tabela: $\bar{x} = \sum x_i f_i / \sum f_i$.
- Mediana e separatrizes: ache a posição ($\sum f_i / 2$ ou $c \sum f_i / p$), ache a classe pela coluna $F_i$, aplique a fórmula com o $F$ da classe **anterior**.
- O resultado tem que cair dentro da classe escolhida.
:::
