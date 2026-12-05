## Quando os dados chegam em tabela

No tópico anterior os dados vinham soltos. Na prova, quase sempre vêm numa **distribuição de frequência**, de um destes dois jeitos:

- **Sem intervalos de classe**: cada linha é um valor exato ($x_i$) e quantas vezes ele aparece ($f_i$). Ex.: número de filhos por família.
- **Com intervalos de classe**: cada linha é uma faixa ($150 \vdash 154$) e quantos dados caem nela. Aqui $x_i$ é o **ponto médio** da classe.

A boa notícia: **a fórmula é a mesma para os dois casos**. A única diferença é de onde vem o $x_i$.

:::intuicao A ideia
Uma tabela é só uma forma compacta de escrever dados repetidos. Se o valor 2 aparece 12 vezes, em vez de somar $2 + 2 + \dots + 2$ doze vezes, você faz $2 \times 12$. Por isso todas as somas ganham o $f_i$ multiplicando.
:::

## As fórmulas do formulário

:::definicao Variância, desvio padrão e CV em tabelas
$$s^2 = \frac{\sum f_i x_i^2}{\sum f_i} - \bar{x}^2 \qquad\qquad s = \sqrt{\frac{\sum f_i x_i^2}{\sum f_i} - \bar{x}^2} \qquad\qquad CV = \frac{s}{\bar{x}} \times 100$$

com $\bar{x} = \dfrac{\sum x_i f_i}{\sum f_i}$.

O professor também escreve sem calcular a média antes:

$$s^2 = \frac{\sum f_i x_i^2}{\sum f_i} - \left(\frac{\sum x_i f_i}{\sum f_i}\right)^2$$

**Condições**: $x_i$ é o valor (sem classes) ou o ponto médio $\frac{l_i + L_i}{2}$ (com classes); divide-se por $\sum f_i$, o total de dados.
:::

:::definicao Amplitude total em tabelas
- Sem classes: $AT = x_{max} - x_{min}$ (o maior e o menor valor que **aparecem** na tabela).
- Com classes: $AT = L_k - l_1$, o limite superior da última classe menos o limite inferior da primeira.
:::

## O método em 4 colunas

Para qualquer tabela, acrescente estas colunas e some cada uma:

| $x_i$ | $f_i$ | $x_i f_i$ | $x_i^2$ | $f_i x_i^2$ |
|---|---|---|---|---|

Com as três somas ($\sum f_i$, $\sum x_i f_i$, $\sum f_i x_i^2$) você calcula **tudo**: média, variância, desvio padrão e CV.

:::exemplo Tabela sem intervalos de classe (Aula 7)
**1. Enunciado.** Calcule a variância e o desvio padrão da distribuição: $x_i$ = 0, 1, 2, 3, 4 com $f_i$ = 2, 6, 12, 7, 3.

**2. Dados.** Cada $x_i$ é um valor exato (não há classes). $\sum f_i = 30$.

**3. O que se pede.** $s^2$ e $s$.

**4. Conceito.** Variância de distribuição de frequência sem intervalos de classe.

**5. Por que este método.** Os dados estão tabelados com frequência; a fórmula com $f_i$ evita repetir cada valor.

**6. Cálculo.**

| $x_i$ | $f_i$ | $x_i f_i$ | $x_i^2$ | $f_i x_i^2$ |
|---|---|---|---|---|
| 0 | 2 | 0 | 0 | 0 |
| 1 | 6 | 6 | 1 | 6 |
| 2 | 12 | 24 | 4 | 48 |
| 3 | 7 | 21 | 9 | 63 |
| 4 | 3 | 12 | 16 | 48 |
| | **30** | **63** | | **165** |

- $\bar{x} = \dfrac{63}{30} = 2{,}1$
- $s^2 = \dfrac{165}{30} - 2{,}1^2 = 5{,}5 - 4{,}41 = 1{,}09$
- $s = \sqrt{1{,}09} \approx 1{,}044$

**7. Resultado.** $s^2 = 1{,}09$ e $s \approx 1{,}04$.

**8. Interpretação.** Os valores se afastam, em média, cerca de 1 unidade da média 2,1.

**Outro caminho.** Pela definição: $\frac{\sum f_i (x_i - \bar{x})^2}{\sum f_i} = \frac{2(4{,}41) + 6(1{,}21) + 12(0{,}01) + 7(0{,}81) + 3(3{,}61)}{30} = \frac{32{,}7}{30} = 1{,}09$. Mais contas com decimais; a forma do formulário é mais rápida.
:::

:::exemplo Tabela com intervalos de classe (Aula 7)
**1. Enunciado.** Calcule AT, variância, desvio padrão e CV das alturas (cm): classes $150 \vdash 154$ até $170 \vdash 174$, com $f_i$ = 4, 9, 11, 8, 5, 3.

**2. Dados.** 6 classes de amplitude 4; $\sum f_i = 40$.

**3. O que se pede.** $AT$, $s^2$, $s$ e $CV$.

**4. Conceito.** Dispersão de distribuição com intervalos de classe.

**5. Por que este método.** Com classes, cada classe é representada pelo ponto médio; o resto é igual ao caso sem classes.

**6. Cálculo.**

| Classes | $x_i$ | $f_i$ | $x_i f_i$ | $x_i^2$ | $f_i x_i^2$ |
|---|---|---|---|---|---|
| 150 ⊢ 154 | 152 | 4 | 608 | 23104 | 92416 |
| 154 ⊢ 158 | 156 | 9 | 1404 | 24336 | 219024 |
| 158 ⊢ 162 | 160 | 11 | 1760 | 25600 | 281600 |
| 162 ⊢ 166 | 164 | 8 | 1312 | 26896 | 215168 |
| 166 ⊢ 170 | 168 | 5 | 840 | 28224 | 141120 |
| 170 ⊢ 174 | 172 | 3 | 516 | 29584 | 88752 |
| | | **40** | **6440** | | **1038080** |

- $AT = L_k - l_1 = 174 - 150 = 24$ cm
- $\bar{x} = \dfrac{6440}{40} = 161$ cm
- $s^2 = \dfrac{1038080}{40} - 161^2 = 25952 - 25921 = 31$ cm²
- $s = \sqrt{31} \approx 5{,}568$ cm
- $CV = \dfrac{5{,}568}{161} \times 100 \approx 3{,}46\%$

**7. Resultado.** $AT = 24$ cm; $s^2 = 31$ cm²; $s \approx 5{,}57$ cm; $CV \approx 3{,}46\%$.

**8. Interpretação.** Alturas de adultos variam pouco em relação à média: o desvio padrão é só 3,46% da média. Um grupo bem homogêneo.

**Outro caminho.** Com números grandes como esses, um truque reduz as contas: subtraia uma constante de todos os $x_i$ (por exemplo 160, ficando −8, −4, 0, 4, 8, 12). A variância **não muda** quando todos os valores são deslocados pela mesma constante: $\frac{4 \cdot 64 + 9 \cdot 16 + 0 + 8 \cdot 16 + 5 \cdot 64 + 3 \cdot 144}{40} - 1^2 = \frac{1280}{40} - 1 = 31$. Só não esqueça de somar 160 de volta na média.
:::

:::atencao Arredonde só no fim
Em $s^2 = 25952 - 25921$, um arredondamento da média para 160 ou 162 mudaria completamente o resultado. Guarde todas as casas até a última conta.
:::

:::erro Usar os limites da classe em vez do ponto médio
Com classes, o $x_i$ é o **ponto médio**. Usar o limite inferior (150, 154...) desloca a média para baixo em meia classe. A variância por acaso não muda (é um deslocamento), mas a média e o CV ficam errados.
:::

:::erro Multiplicar e elevar na ordem errada
A coluna certa é $f_i x_i^2 = f_i \cdot (x_i^2)$: eleva o valor e depois multiplica pela frequência. Elevar o produto, $(x_i f_i)^2$, dá números absurdos.
:::

:::erro Dividir pelo número de classes
$\sum f_i x_i^2$ se divide por $\sum f_i$ (40 dados), nunca por $k$ (6 classes).
:::

## Lendo a dispersão

| Medida | O que diz | Ponto fraco |
|---|---|---|
| $AT$ | Distância entre os extremos | Ignora o miolo; muito sensível a um valor extremo |
| $AIQ = Q_3 - Q_1$ | Espalhamento dos 50% centrais | Ignora as caudas |
| $s^2$ | Média dos quadrados dos desvios | Unidade ao quadrado, difícil de ler |
| $s$ | Distância típica até a média | Absoluto: não compara escalas diferentes |
| $CV$ | $s$ como % da média | Não serve com média zero |

Na lista do professor aparecem muito as frases "**maior desvio padrão = mais disperso**" e "**menor desvio padrão = mais consistente**" (questões 13, 21, 34 e 36). E "o CV serve para comparar conjuntos com **médias diferentes**" (questões 17 e 26).

:::resumo Para levar para a prova
- Acrescente as colunas $x_i f_i$, $x_i^2$, $f_i x_i^2$ e some.
- $\bar{x} = \frac{\sum x_i f_i}{\sum f_i}$; $s^2 = \frac{\sum f_i x_i^2}{\sum f_i} - \bar{x}^2$; $s = \sqrt{s^2}$; $CV = \frac{s}{\bar{x}} \cdot 100$.
- Com classes, $x_i$ é o ponto médio e $AT = L_k - l_1$.
- Não arredonde a média antes de calcular a variância.
:::
