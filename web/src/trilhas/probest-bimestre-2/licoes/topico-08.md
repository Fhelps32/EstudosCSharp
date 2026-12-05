## O que estes experimentos têm em comum?

O professor abre a Aula 10 com três situações:
- peças saindo de uma linha de produção, conformes ou não;
- tiros contra um alvo, acertando a mosca ou não;
- pessoas respondendo se vão ou não viajar nas próximas férias.

Em todas, a mesma prova se repete várias vezes, e cada repetição tem **só dois resultados**. A pergunta natural é: em $n$ repetições, qual a probabilidade de acontecerem exatamente $x$ "sucessos"? A distribuição binomial responde isso com uma fórmula só.

:::intuicao A ideia
"Sucesso" não quer dizer coisa boa. É só o resultado que você está **contando**. Se a pergunta é sobre peças defeituosas, "sucesso" é a peça sair defeituosa (questão 33 da lista).
:::

## As 4 condições

:::definicao Experimento binomial (Aula 10)
Um experimento é binomial quando cumpre os **4 critérios**:
1. **Número fixo de provas** ($n$).
2. **Provas independentes**: o resultado de uma não afeta as outras.
3. **Dois resultados possíveis** em cada prova: sucesso (probabilidade $p$) e falha (probabilidade $q = 1 - p$).
4. **Probabilidade constante**: $p$ é o mesmo em todas as provas.

A variável aleatória $X$ é **o número de sucessos** nas $n$ provas; pode valer $0, 1, \dots, n$.
:::

:::atencao Sem reposição quase sempre quebra a condição 4
Tirar bolas de uma urna sem reposição muda $p$ a cada retirada: **não** é binomial (use contagem, tópico 5). O professor lembra uma exceção prática: em testes sem reposição em que a amostra é bem pequena em relação à população (até 5%), $p$ quase não muda e a binomial é uma boa aproximação.
:::

## De onde vem a fórmula

Quatro componentes são testados; cada um funciona (S) com probabilidade $p$ ou falha (F) com probabilidade $q$. De quantos modos podemos ter exatamente 3 sucessos?

| Modo | Probabilidade |
|---|---|
| S S S F | $p \cdot p \cdot p \cdot q = p^3 q$ |
| S S F S | $p \cdot p \cdot q \cdot p = p^3 q$ |
| S F S S | $p^3 q$ |
| F S S S | $p^3 q$ |

São **4 modos**, todos com a mesma probabilidade $p^3 q^1$. Total: $4 \cdot p^3 q$. E 4 é justamente $C_{4,3}$: o número de maneiras de escolher **quais** 3 das 4 posições recebem S.

Para qualquer $x$:

| $x$ | Nº de modos | Probabilidade |
|---|---|---|
| 0 | 1 | $1 \cdot p^0 q^4$ |
| 1 | 4 | $4 \cdot p^1 q^3$ |
| 2 | 6 | $6 \cdot p^2 q^2$ |
| 3 | 4 | $4 \cdot p^3 q^1$ |
| 4 | 1 | $1 \cdot p^4 q^0$ |

:::definicao Fórmula da distribuição binomial
$$P(X = x) = \frac{n!}{(n - x)!\,x!} \cdot p^x \cdot q^{n - x}$$

- $\dfrac{n!}{(n-x)!\,x!} = C_{n,x}$: quantas sequências têm exatamente $x$ sucessos;
- $p^x \cdot q^{n-x}$: a probabilidade de **uma** dessas sequências ($x$ sucessos e $n - x$ falhas, independentes).

**Condições**: as 4 do experimento binomial; $x$ inteiro entre $0$ e $n$.
:::

:::atencao Errata do slide
No slide de notação, "P(x): probabilidade de se obter exatamente **n** sucessos" deveria dizer exatamente **x** sucessos. $n$ é o número de provas; $x$ é o número de sucessos.
:::

:::exemplo Exatamente 3 de 4 alarmes (Aula 10)
**1. Enunciado.** Um sistema de segurança tem 4 alarmes idênticos de pressão alta, cada um com probabilidade de sucesso $p = 0{,}8$. Qual a probabilidade de exatamente 3 alarmes soarem quando a pressão atingir o limite?

**2. Dados.** $n = 4$; $x = 3$; $p = 0{,}8$; $q = 0{,}2$.

**3. O que se pede.** $P(X = 3)$.

**4. Conceito.** Distribuição binomial.

**5. Por que este método.** 4 provas fixas (alarmes), independentes, cada uma soa ou não, com a mesma $p$. As 4 condições valem.

**6. Cálculo.**
- $C_{4,3} = \dfrac{4!}{1!\,3!} = 4$.
- $p^3 q^1 = 0{,}8^3 \times 0{,}2 = 0{,}512 \times 0{,}2 = 0{,}1024$.
- $P(3) = 4 \times 0{,}1024 = 0{,}4096$.

**7. Resultado.** $P(X = 3) = 0{,}4096 \approx 41\%$.

**8. Interpretação.** Em cerca de 41% das vezes, exatamente um dos quatro alarmes falha.

**Outro caminho.** Listar os 4 modos (SSSF, SSFS, SFSS, FSSS), cada um com $0{,}1024$, e somar. É o que o professor faz no slide, e é ótimo para conferir.
:::

## "Pelo menos", "no máximo": somar ou usar o complementar

A fórmula dá a probabilidade de **um** valor de $x$. Para intervalos, some os valores (são eventos mutuamente exclusivos: não dá para ter 3 e 4 sucessos ao mesmo tempo).

:::exemplo Pelo menos 3 de 4 alarmes (Aula 10)
**1. Enunciado.** Com os mesmos 4 alarmes ($p = 0{,}8$), qual a probabilidade de **pelo menos** 3 soarem?

**2. Dados.** $n = 4$; $p = 0{,}8$; $q = 0{,}2$.

**3. O que se pede.** $P(X \geq 3) = P(3) + P(4)$.

**4. Conceito.** Binomial + soma de eventos mutuamente exclusivos.

**5. Por que este método.** "Pelo menos 3" em 4 provas é "3 ou 4"; só dois termos, então somar é rápido.

**6. Cálculo.**
- $P(3) = 0{,}4096$ (exemplo anterior).
- $P(4) = 1 \times 0{,}8^4 \times 0{,}2^0 = 0{,}4096$.
- $P(X \geq 3) = 0{,}4096 + 0{,}4096 = 0{,}8192$.

**7. Resultado.** $\approx 81{,}9\%$.

**8. Interpretação.** Um sistema que só atua com pelo menos 3 alarmes funciona em cerca de 82% das invasões.

**Outro caminho.** Complementar: $1 - P(0) - P(1) - P(2) = 1 - 0{,}0016 - 0{,}0256 - 0{,}1536 = 0{,}8192$. Mais contas aqui; compensa quando o intervalo pedido é o lado grande.
:::

:::exemplo Canhotos numa turma (Aula 10)
**1. Enunciado.** 10% das pessoas são canhotas. Numa turma de 15 estudantes, qual a probabilidade de (a) exatamente 3 canhotos; (b) ao menos 3 canhotos?

**2. Dados.** $n = 15$; $p = 0{,}1$; $q = 0{,}9$.

**3. O que se pede.** (a) $P(X = 3)$; (b) $P(X \geq 3)$.

**4. Conceito.** Binomial; complementar.

**5. Por que este método.** Número fixo (15); a lateralidade de um não afeta a do outro; dois resultados (canhoto ou destro); $p = 0{,}1$ para todos. As 4 condições valem.

**6. Cálculo.**
- (a) $P(3) = \dfrac{15!}{12!\,3!} \cdot 0{,}1^3 \cdot 0{,}9^{12} = 455 \times 0{,}001 \times 0{,}2824 \approx 0{,}129$.
- (b) "Ao menos 3" vai de 3 até 15: treze termos. Pelo complementar:
  - $P(0) = 0{,}9^{15} \approx 0{,}206$
  - $P(1) = 15 \times 0{,}1 \times 0{,}9^{14} \approx 0{,}343$
  - $P(2) = 105 \times 0{,}01 \times 0{,}9^{13} \approx 0{,}267$
  - $P(X \geq 3) = 1 - 0{,}206 - 0{,}343 - 0{,}267 = 0{,}184$

**7. Resultado.** (a) $\approx 0{,}129$; (b) $\approx 0{,}184$.

**8. Interpretação.** Em cerca de 18% das turmas de 15 alunos haverá 3 ou mais canhotos.

**Outro caminho.** O professor usa uma tabela de probabilidades binomiais para $P(0)$, $P(1)$ e $P(2)$. A tabela do slide só vai até $n = 4$; para $n = 15$, calcule pela fórmula como acima. **Arredonde só o resultado final.**
:::

:::erro Esquecer o coeficiente C(n, x)
$0{,}8^3 \times 0{,}2 = 0{,}1024$ é a probabilidade de **uma** ordem específica (por exemplo SSSF). Sem multiplicar por $C_{4,3} = 4$, você esquece as outras três ordens.
:::

:::erro Trocar os expoentes
O expoente de $p$ é o número de **sucessos** ($x$); o de $q$ é o de **falhas** ($n - x$). Escrever $p^{n-x} q^x$ calcula a probabilidade do evento oposto.
:::

:::erro Somar até o valor errado
"Ao menos 3" inclui o 3: o complementar é "no máximo 2" ($0, 1, 2$). Tirar só $P(0) + P(1)$ ou incluir $P(3)$ no complementar são erros de fronteira muito comuns.
:::

## Média e desvio padrão da binomial

Não é preciso montar a tabela inteira: a binomial tem atalhos.

:::definicao Parâmetros (Aula 10)
$$\mu = n \cdot p \qquad\qquad \sigma = \sqrt{n \cdot p \cdot q} \qquad (\text{variância } \sigma^2 = n \cdot p \cdot q)$$
:::

| Situação da aula | $\mu = np$ | $\sigma = \sqrt{npq}$ |
|---|---|---|
| 3 alarmes, $p = 0{,}8$ | $2{,}4$ alarmes | $\sqrt{0{,}48} \approx 0{,}69 \approx 0{,}7$ |
| 7 acidentes, $p = 0{,}2$ | $1{,}4$ acidentes | $\sqrt{1{,}12} \approx 1{,}06$ |
| 100 bebês, $p = 0{,}5$ | $50$ meninas | $\sqrt{25} = 5$ |
| 100 bebês, $p = 0{,}75$ | $75$ meninas | $\sqrt{18{,}75} \approx 4{,}33$ |

:::atencao Errata do slide dos acidentes
O slide escreve $\sigma = \sqrt{0{,}12} = 1{,}1$. A conta certa é $\sqrt{n \cdot p \cdot q} = \sqrt{7 \times 0{,}2 \times 0{,}8} = \sqrt{1{,}12} \approx 1{,}06$ (que arredonda para 1,1). O resultado do slide está certo; o número dentro da raiz está digitado errado. Confere com a Aula 9, que achou $\sigma \approx 1{,}05$ pela tabela.
:::

:::exemplo O método Ericsson (Aula 10)
**1. Enunciado.** O método Ericsson de seleção de sexo alega 75% de sucesso. Cem casais usam o método e nascem 75 meninas em 100 bebês. (a) Se o método não tem efeito ($p = 0{,}5$), qual a média e o desvio padrão do número de meninas? (b) E se for eficaz ($p = 0{,}75$)? (c) Dá para considerar o método eficaz?

**2. Dados.** $n = 100$; observado: 75 meninas.

**3. O que se pede.** $\mu$ e $\sigma$ nos dois cenários e uma conclusão.

**4. Conceito.** Média e desvio padrão da binomial como régua do "esperado".

**5. Por que este método.** Cada nascimento é uma prova independente com dois resultados; o número de meninas é binomial.

**6. Cálculo.**
- (a) $\mu = 100 \times 0{,}5 = 50$; $\sigma = \sqrt{100 \times 0{,}5 \times 0{,}5} = 5$.
- (b) $\mu = 100 \times 0{,}75 = 75$; $\sigma = \sqrt{100 \times 0{,}75 \times 0{,}25} \approx 4{,}33$.
- (c) Sem efeito, 75 estaria $\frac{75 - 50}{5} = 5$ desvios padrão acima da média.

**7. Resultado.** (a) 50 e 5; (b) 75 e 4,33; (c) sim, há forte indício de que o método funciona.

**8. Interpretação.** Se o método não fizesse nada, o normal seria algo perto de 50 meninas, variando uns 5 para cima ou para baixo. Chegar a 75 por acaso, 5 desvios acima, é extremamente improvável. Já com o método eficaz, 75 é exatamente o esperado.

**Outro caminho.** O slide deixa a pergunta (c) em aberto. Uma regra prática comum nos livros (não está nos slides) considera "incomum" um valor a mais de 2 desvios padrão da média: aqui, fora de $50 \pm 10$, ou seja, abaixo de 40 ou acima de 60.
:::

:::erro Esquecer a raiz no desvio padrão
$n \cdot p \cdot q$ é a **variância**. O desvio padrão é a raiz. Na questão 40 da lista, a variância de $n = 5$, $p = 0{,}3$ é $1{,}05$; o desvio padrão seria $\approx 1{,}02$.
:::

## Quando NÃO é binomial

| Situação | Por que não |
|---|---|
| 3 bolas de uma urna de 20, sem reposição | $p$ muda a cada retirada (condição 4) |
| Lançar um dado até sair 6 | O número de provas não é fixo (condição 1) |
| Resultado de um dado (1 a 6) | Seis resultados, não dois (condição 3), a menos que você agrupe ("sair 6" × "não sair 6") |
| Tempo de espera numa fila | Variável contínua, não é contagem de sucessos |

Na Parte 1 da lista, as alternativas "Normal", "Poisson", "Exponencial" e "Uniforme" (questão 4) **não estão no conteúdo deste bimestre**: aparecem só como distratores. Basta reconhecer que o cenário descrito (número fixo de pacientes, melhora ou não, mesma probabilidade, independentes) é o da binomial.

:::resumo Para levar para a prova
- Confira as 4 condições: $n$ fixo, independentes, dois resultados, $p$ constante.
- $P(X = x) = \frac{n!}{(n-x)!\,x!}\, p^x q^{n-x}$, com $q = 1 - p$.
- "Pelo menos" / "no máximo": some os termos ou use $1 - $ complementar.
- $\mu = np$; $\sigma^2 = npq$; $\sigma = \sqrt{npq}$.
- Arredonde só no final.
:::
