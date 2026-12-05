## A média não conta a história toda

O professor abre a Aula 7 com quatro irmãos e as suas quatro notas:

| Aluno | Nota 1 | Nota 2 | Nota 3 | Nota 4 | $\bar{x}$ |
|---|---|---|---|---|---|
| A1 | 10 | 10 | 0 | 0 | 5 |
| A2 | 5 | 0 | 10 | 5 | 5 |
| A3 | 8 | 3 | 2 | 7 | 5 |
| A4 | 5 | 5 | 5 | 5 | 5 |

Os quatro têm média 5, mas ninguém diria que são alunos iguais. O A4 tira sempre 5; o A1 oscila entre o máximo e o zero. O que muda é **o quanto as notas se afastam da média**. É isso que as medidas de dispersão medem.

:::intuicao A ideia
Dispersão é "espalhamento". Quanto maior a medida, mais espalhados estão os dados em torno da média e menos a média, sozinha, representa o conjunto. Dispersão zero quer dizer que todos os valores são iguais (o aluno A4).
:::

## Amplitude total (AT)

$$AT = x_{max} - x_{min}$$

É a conta mais simples: o maior valor menos o menor.

| Aluno | Conta | $AT$ |
|---|---|---|
| A1 | $10 - 0$ | 10 |
| A2 | $10 - 0$ | 10 |
| A3 | $8 - 2$ | 6 |
| A4 | $5 - 5$ | 0 |

Repare no problema: **A1 e A2 empatam com AT = 10**, mas o A2 tem duas notas na média e o A1 nenhuma. A amplitude só olha para os dois extremos e ignora todo o resto. Um único valor muito diferente (um *outlier*) muda a amplitude inteira.

## Variância e desvio padrão

A ideia é usar **todos** os valores: medir a distância de cada um até a média e tirar uma espécie de média dessas distâncias.

1. **Desvio** de cada valor: $x_i - \bar{x}$.
2. A soma dos desvios é sempre zero (os positivos cancelam os negativos). Por isso elevamos cada desvio ao quadrado: $(x_i - \bar{x})^2$.
3. A **variância** é a média desses quadrados.
4. O **desvio padrão** é a raiz quadrada da variância, para voltar à unidade original dos dados.

:::definicao Variância e desvio padrão (dados não agrupados)
$$s^2 = \frac{\sum (x_i - \bar{x})^2}{n} \qquad\qquad s = \sqrt{s^2}$$

Forma equivalente, que dá menos conta com números "quebrados":

$$s^2 = \frac{\sum x_i^2}{n} - \bar{x}^2$$

**Condições de uso**: dados soltos (não agrupados), cada valor contado uma vez. A unidade de $s^2$ é a unidade dos dados **ao quadrado** (notas², cm²); a de $s$ é a mesma dos dados.
:::

:::atencao Dividir por n ou por n − 1?
No material do professor (Aula 7 e formulário da lista), a variância divide por $n$. Muitos livros e calculadoras (e a função `DESVPAD.A` do Excel) dividem por $n - 1$, a chamada variância **amostral**. Na prova, siga o professor: **divida por $n$**. Os exercícios deste guia mostram um aviso específico quando a sua resposta bate com a versão $n - 1$.
:::

Para o aluno A3 (notas 8, 3, 2, 7; $\bar{x} = 5$):

| $x_i$ | $x_i - \bar{x}$ | $(x_i - \bar{x})^2$ |
|---|---|---|
| 8 | 3 | 9 |
| 3 | −2 | 4 |
| 2 | −3 | 9 |
| 7 | 2 | 4 |
| | **0** | **26** |

$$s^2 = \frac{26}{4} = 6{,}5 \qquad s = \sqrt{6{,}5} \approx 2{,}55$$

Fazendo o mesmo para todos: A1 tem $s^2 = 25$ ($s = 5$), A2 tem $s^2 = 12{,}5$ ($s \approx 3{,}54$), A3 tem $s^2 = 6{,}5$ ($s \approx 2{,}55$) e A4 tem $s^2 = 0$. Agora A1 e A2 **não empatam**: a variância percebeu que o A2 é mais regular.

:::exemplo Variância de dados brutos (exemplo da Aula 7)
**1. Enunciado.** Calcule a variância e o desvio padrão de 40, 45, 48, 52, 54, 62, 70.

**2. Dados.** $n = 7$ valores, não agrupados.

**3. O que se pede.** $s^2$ e $s$.

**4. Conceito.** Variância de dados não agrupados, dividindo por $n$.

**5. Por que este método.** Os dados vieram soltos, sem tabela de frequência.

**6. Cálculo.**
- Média: $\bar{x} = \dfrac{40 + 45 + 48 + 52 + 54 + 62 + 70}{7} = \dfrac{371}{7} = 53$.
- Desvios: $-13, -8, -5, -1, 1, 9, 17$ (soma zero, confere).
- Quadrados: $169, 64, 25, 1, 1, 81, 289$. Soma: $630$.
- $s^2 = \dfrac{630}{7} = 90$.
- $s = \sqrt{90} \approx 9{,}49$.

**7. Resultado.** $s^2 = 90$ e $s \approx 9{,}49$.

**8. Interpretação.** Em média, os valores ficam a cerca de 9,5 unidades da média 53.

**Outro caminho.** Pela forma $\frac{\sum x_i^2}{n} - \bar{x}^2$: $\sum x_i^2 = 20293$, então $s^2 = \frac{20293}{7} - 53^2 = 2899 - 2809 = 90$. Mesmo resultado, sem calcular desvios.
:::

:::erro Esquecer de elevar ao quadrado
Somar os desvios sem elevar ao quadrado dá sempre **zero**. Se a sua variância deu zero e os dados não são todos iguais, foi isso.
:::

:::erro Elevar ao quadrado a soma, e não cada termo
$\sum x_i^2$ (eleva cada um e depois soma) é diferente de $(\sum x_i)^2$ (soma e depois eleva). No exemplo, $\sum x_i^2 = 20293$, mas $(\sum x_i)^2 = 371^2 = 137641$.
:::

:::erro Esquecer a raiz no desvio padrão
Variância e desvio padrão são coisas diferentes. Se a questão pede **desvio padrão**, tire a raiz. Uma resposta igual ao quadrado do que se esperava denuncia o esquecimento.
:::

## Coeficiente de variação (CV)

O desvio padrão é **absoluto**: depende da escala dos dados. Um desvio de 5 kg é enorme para pesar recém-nascidos e desprezível para pesar caminhões. O CV resolve isso dividindo pela média:

$$CV = \frac{s}{\bar{x}} \times 100$$

O resultado é um **percentual**: quanto o desvio padrão representa em relação à média. Quanto maior o CV, maior a dispersão **relativa**.

:::definicao Quando usar o CV
- Para **comparar a variabilidade** de conjuntos com médias diferentes, ou medidos em unidades diferentes (altura em cm e peso em kg).
- Para decidir qual processo é **mais regular (mais consistente)**: o de menor CV.
- Só faz sentido com média diferente de zero (e, na prática, com dados positivos).
:::

:::exemplo Qual máquina descartar (Tarefa 2 da Aula 7)
**1. Enunciado.** Uma empresa tem duas máquinas com produção semanal A: 7, 12, 3, 7, 4, 10, 6 e B: 2, 10, 1, 5, 15, 7, 9. Determine qual descartar com base no CV.

**2. Dados.** Dois conjuntos de 7 valores, não agrupados.

**3. O que se pede.** O CV de cada máquina e a decisão.

**4. Conceito.** Coeficiente de variação como medida de regularidade.

**5. Por que este método.** O enunciado pede o CV. E mesmo que não pedisse: comparar regularidade de dois processos é exatamente o uso do CV.

**6. Cálculo.**
- Máquina A: $\bar{x} = 49/7 = 7$. Quadrados dos desvios: $0, 25, 16, 0, 9, 9, 1$, soma $60$. $s^2 = 60/7 \approx 8{,}571$; $s \approx 2{,}928$. $CV_A = \frac{2{,}928}{7} \times 100 \approx 41{,}8\%$.
- Máquina B: $\bar{x} = 49/7 = 7$. Quadrados dos desvios: $25, 9, 36, 4, 64, 0, 4$, soma $142$. $s^2 = 142/7 \approx 20{,}286$; $s \approx 4{,}504$. $CV_B = \frac{4{,}504}{7} \times 100 \approx 64{,}3\%$.

**7. Resultado.** $CV_A \approx 41{,}8\%$ e $CV_B \approx 64{,}3\%$. Descartar a **máquina B**.

**8. Interpretação.** As duas produzem, em média, 7 unidades por semana. A diferença está na regularidade: a produção da B varia muito mais em torno da média, o que dificulta planejar. Com a mesma média, fica a mais previsível.

**Outro caminho.** Como as médias são iguais, comparar só $s$ já levaria à mesma decisão. O CV é indispensável quando as médias são diferentes.
:::

:::erro Escolher pelo maior CV ou pela maior média
O critério é **regularidade**: descarta-se o processo de **maior** CV (mais disperso). A média igual nas duas máquinas é justamente a pista de que a decisão não depende dela.
:::

:::resumo Para levar para a prova
- $AT = x_{max} - x_{min}$: rápida, mas só olha os extremos.
- $s^2 = \frac{\sum (x_i - \bar{x})^2}{n}$ ou $\frac{\sum x_i^2}{n} - \bar{x}^2$, dividindo por $n$ como o professor.
- $s = \sqrt{s^2}$, na mesma unidade dos dados.
- $CV = \frac{s}{\bar{x}} \times 100$: dispersão relativa, em %; serve para comparar conjuntos. Menor CV = mais consistente.
:::
