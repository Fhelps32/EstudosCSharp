## Três relações entre eventos

Até aqui, cada probabilidade era uma contagem. Agora vamos **combinar** probabilidades que já conhecemos. O formulário do professor traz três regras, uma para cada relação entre dois eventos A e B:

| Relação | O que quer dizer | Regra do formulário |
|---|---|---|
| Mutuamente exclusivos | Não podem acontecer juntos | $p(E) = p(A) + p(B)$ |
| Independentes | Um não muda a chance do outro | $p(E) = p(A) \times p(B)$ |
| Complementares | Um é exatamente o "não" do outro | $1 = p(A) + p(B)$ |

:::intuicao A ideia
- **"ou"** entre eventos que não se misturam → **soma**.
- **"e"** entre eventos que não se influenciam → **multiplica**.
- **"não"** → **1 menos**.

O trabalho na prova é reconhecer qual relação o enunciado descreve.
:::

## Eventos complementares

:::definicao Complementar
O complementar de A (escrito $\bar{A}$, ou "não A") é o evento formado por tudo de $S$ que não está em A. A e $\bar{A}$ são mutuamente exclusivos e, juntos, cobrem $S$. Por isso

$$P + Q = 1 \quad\Rightarrow\quad Q = 1 - P$$

onde $P = P(A)$ e $Q = P(\bar{A})$.
:::

Exemplos: se a probabilidade de chover é 0,30, a de **não** chover é $1 - 0{,}30 = 0{,}70$ (questão 14 da lista).

:::dica O truque do "pelo menos um"
"Pelo menos um" tem muitos casos (um, dois, três...). O contrário dele tem um caso só: **nenhum**. Então

$$P(\text{pelo menos um}) = 1 - P(\text{nenhum})$$

Duas moedas viciadas com $P(\text{cara}) = 0{,}6$: $P(\text{pelo menos uma cara}) = 1 - P(\text{coroa e coroa}) = 1 - 0{,}4 \times 0{,}4 = 0{,}84$ (questão 31).
:::

## Eventos mutuamente exclusivos

:::definicao Mutuamente exclusivos
A e B são mutuamente exclusivos se a ocorrência de um **exclui** a possibilidade do outro: $P(A \text{ e } B) = 0$. Nesse caso,

$$P(A \text{ ou } B) = P(A) + P(B)$$

Para vários eventos dois a dois exclusivos: $P(E) = \sum_{i=1}^{n} p_i$.
:::

:::exemplo As cores dos carros (Aula 8)
**1. Enunciado.** Uma fábrica produz 8% dos carros em cinza, 12% em branco, 13% em preto e 20% em prata. (a) Qual a probabilidade de um carro ser de uma dessas cores? (b) E de não ser de nenhuma delas?

**2. Dados.** $p_{cin} = 0{,}08$; $p_{bra} = 0{,}12$; $p_{pre} = 0{,}13$; $p_{pra} = 0{,}20$.

**3. O que se pede.** (a) $P(\text{cinza ou branco ou preto ou prata})$; (b) a probabilidade do complementar.

**4. Conceito.** (a) Soma de eventos mutuamente exclusivos; (b) complementar.

**5. Por que este método.** Um carro tem uma cor só: as cores se excluem. E "nenhuma dessas" é exatamente o contrário de "uma dessas".

**6. Cálculo.**
- (a) $P_e = 0{,}08 + 0{,}12 + 0{,}13 + 0{,}20 = 0{,}53$.
- (b) $P + Q = 1 \Rightarrow Q = 1 - 0{,}53 = 0{,}47$.

**7. Resultado.** (a) 53%; (b) 47%.

**8. Interpretação.** Quase metade da produção sai em outras cores.

**Outro caminho.** Não há: sem as outras porcentagens, o complementar é o único jeito de achar (b).
:::

## Eventos independentes

:::definicao Independentes
A e B são independentes quando a ocorrência de um **não altera** a probabilidade do outro. Nesse caso,

$$P(A \text{ e } B) = P(A) \times P(B)$$

Situações típicas: lançamentos de dado ou moeda; retiradas **com reposição**; peças ou tarefas que "não dependem umas das outras".
:::

:::exemplo Duas cartas com reposição
**1. Enunciado.** De um baralho de 52 cartas, tira-se uma carta, devolve-se, embaralha-se e tira-se outra. Qual a probabilidade de saírem dois azes?

**2. Dados.** 4 ases em 52 cartas; **com** reposição.

**3. O que se pede.** $P(\text{ás e ás})$.

**4. Conceito.** Produto de eventos independentes.

**5. Por que este método.** Com reposição, o baralho volta ao estado inicial: a primeira carta não muda a chance da segunda.

**6. Cálculo.** $P = \dfrac{4}{52} \times \dfrac{4}{52} = \dfrac{1}{13} \times \dfrac{1}{13} = \dfrac{1}{169} \approx 0{,}0059$.

**7. Resultado.** $P \approx 0{,}59\%$.

**8. Interpretação.** Cerca de 6 em cada 1000 tentativas.

**Outro caminho.** Pela contagem: $n(S) = 52 \times 52 = 2704$ pares ordenados; $n(A) = 4 \times 4 = 16$; $\frac{16}{2704} = \frac{1}{169}$.
:::

## Sem reposição: a segunda probabilidade muda

Sem reposição, a primeira retirada **muda** a composição do que sobrou. Os eventos deixam de ser independentes, mas a regra do produto continua valendo se você usar, na segunda etapa, a probabilidade **já atualizada**:

$$P(A \text{ e } B) = P(A) \times P(B \text{ dado que } A \text{ ocorreu})$$

:::exemplo Duas cartas sem reposição
**1. Enunciado.** Retiram-se duas cartas, consecutivamente e sem reposição. Qual a probabilidade de saírem dois azes?

**2. Dados.** 4 ases em 52 cartas; **sem** reposição.

**3. O que se pede.** $P(\text{ás e ás})$.

**4. Conceito.** Regra do produto com probabilidade atualizada.

**5. Por que este método.** Depois de tirar um ás, sobram 51 cartas e só 3 ases.

**6. Cálculo.** $P = \dfrac{4}{52} \times \dfrac{3}{51} = \dfrac{12}{2652} \approx 0{,}004525$.

**7. Resultado.** $P \approx 0{,}45\%$.

**8. Interpretação.** É menor que com reposição (0,59%): sem devolver, há menos ases disponíveis para a segunda carta.

**Outro caminho.** Por combinação: $\frac{C_{4,2}}{C_{52,2}} = \frac{6}{1326} \approx 0{,}004525$.
:::

:::atencao "Em qualquer ordem" dobra a conta
"Uma carta de ouros **e** uma de paus", sem reposição: $\frac{13}{52} \times \frac{13}{51} \approx 0{,}0637$ é a chance de ouros **primeiro** e paus **depois**. Se a ordem não importa, paus-depois-ouros também serve, e tem a mesma chance: o total é $2 \times 0{,}0637 \approx 0{,}1275$. Leia o enunciado e decida; se ele for ambíguo, diga na prova qual interpretação você usou.
:::

:::erro Tratar "sem reposição" como independente
Fazer $\frac{4}{52} \times \frac{4}{52}$ num problema sem reposição ignora que uma carta saiu. Sempre pergunte: **quantos sobraram de cada tipo?**
:::

## União de eventos quaisquer (regra geral)

Se A e B **podem** acontecer juntos, somar $P(A) + P(B)$ conta a parte comum duas vezes. A regra geral desconta essa parte:

$$P(A \text{ ou } B) = P(A) + P(B) - P(A \text{ e } B)$$

Quando A e B são mutuamente exclusivos, $P(A \text{ e } B) = 0$ e a regra vira a soma simples do formulário.

:::atencao Além dos slides
A regra geral da união e a probabilidade condicional (a seguir) **não estão nos slides das aulas**, mas aparecem nas questões 27, 35 e 37 da lista. Por isso estão aqui.
:::

## Probabilidade condicional

$P(A \mid B)$ se lê "probabilidade de A **dado que** B ocorreu". Saber que B ocorreu **encolhe o espaço amostral** para B:

$$P(A \mid B) = \frac{P(A \text{ e } B)}{P(B)} \qquad (P(B) > 0)$$

E com ela vem a definição mais precisa de independência: A e B são independentes quando $P(A \mid B) = P(A)$, ou seja, saber de B não muda nada sobre A. Isso equivale a $P(A \text{ e } B) = P(A) \times P(B)$.

:::exemplo Produtos X e Y (questão 35 da lista)
**1. Enunciado.** 60% dos entrevistados usam X, 40% usam Y e 20% usam ambos. Calcule $P(X \text{ ou } Y)$, $P(X \mid Y)$ e diga se os eventos são independentes.

**2. Dados.** $P(X) = 0{,}6$; $P(Y) = 0{,}4$; $P(X \text{ e } Y) = 0{,}2$.

**3. O que se pede.** União, condicional e teste de independência.

**4. Conceito.** Regra geral da união; probabilidade condicional; definição de independência.

**5. Por que este método.** X e Y acontecem juntos (20% usam ambos): não são exclusivos, então a união precisa descontar a interseção.

**6. Cálculo.**
- $P(X \text{ ou } Y) = 0{,}6 + 0{,}4 - 0{,}2 = 0{,}8$.
- $P(X \mid Y) = \dfrac{0{,}2}{0{,}4} = 0{,}5$.
- Independência: $P(X) \times P(Y) = 0{,}6 \times 0{,}4 = 0{,}24 \neq 0{,}2$. **Não** são independentes.

**7. Resultado.** 0,8; 0,5; não independentes.

**8. Interpretação.** Entre quem usa Y, só metade usa X; na população toda, 60% usam X. Saber que a pessoa usa Y **diminui** a chance de ela usar X.

**Outro caminho.** Teste pela condicional: $P(X \mid Y) = 0{,}5 \neq P(X) = 0{,}6$. Mesma conclusão. Na lista, a afirmação III diz que 0,2 "é igual" a 0,24: é falsa, e por isso a resposta da questão é a alternativa D (apenas I e II).
:::

:::erro Confundir exclusivos com independentes
São quase opostos. Se A e B são mutuamente exclusivos (e têm probabilidade positiva), saber que A aconteceu garante que B **não** aconteceu: isso é dependência total. Exclusivos usam a **soma** ("ou"); independentes usam o **produto** ("e").
:::

:::resumo Para levar para a prova
| Palavra-chave | Situação | Conta |
|---|---|---|
| "não", "nenhum" | Complementar | $1 - P$ |
| "pelo menos um" | Complementar de "nenhum" | $1 - P(\text{nenhum})$ |
| "ou", não acontecem juntos | Mutuamente exclusivos | $P(A) + P(B)$ |
| "ou", podem acontecer juntos | União geral | $P(A) + P(B) - P(A \text{ e } B)$ |
| "e", com reposição / independentes | Independentes | $P(A) \times P(B)$ |
| "e", sem reposição | Produto atualizado | $P(A) \times P(B \mid A)$ |
| "dado que" | Condicional | $\frac{P(A \text{ e } B)}{P(B)}$ |
:::
