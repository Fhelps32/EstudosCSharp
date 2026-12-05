## Por que contar

A fórmula $P(A) = \frac{n(A)}{n(S)}$ exige saber **quantos** resultados existem. Com dois dados dá para listar os 36. Com 3 bolas tiradas de uma urna de 20, são 1140 grupos; com códigos de produto, milhares. A **contagem** calcula esses números sem listar nada.

:::intuicao A pergunta que decide tudo
Diante de qualquer problema de contagem, pergunte: **trocar a ordem dos escolhidos gera um resultado diferente?**
- Se sim (pódio, senha, cargos diferentes, anagrama): é **arranjo** (ou permutação, se usar todos).
- Se não (comissão, grupo, mão de cartas, bolas tiradas juntas): é **combinação**.
:::

## Princípio multiplicativo (princípio básico da contagem)

:::definicao Princípio básico da contagem
Se uma etapa pode ser feita de $m$ maneiras e, para cada uma delas, uma segunda etapa pode ser feita de $n$ maneiras, o total de resultados é $m \times n$. Vale para qualquer número de etapas.
:::

Os três exemplos da Aula 8:

| Situação | Conta | Total |
|---|---|---|
| 4 padrões de construção × 3 padrões de fachada | $4 \times 3$ | 12 |
| Um dado e uma moeda | $6 \times 2$ | 12 |
| Dois dados (vermelho e azul) | $6 \times 6$ | 36 |

:::dica Desenhe as casas
Desenhe um tracinho para cada etapa e escreva em cima quantas opções ela tem. Para uma senha de 3 letras distintas escolhidas entre A, B, C, D, E: $\underline{5} \times \underline{4} \times \underline{3} = 60$. A cada casa, uma opção a menos, porque não pode repetir.
:::

## Permutação: todos, em ordem

:::definicao Permutação
O número de maneiras de **ordenar $N$ elementos distintos** é

$$N! = N \times (N - 1) \times (N - 2) \times \dots \times 2 \times 1$$

Por convenção, $0! = 1$.
:::

No problema do caixeiro viajante da Aula 8, saindo da origem O, há 4 pontos (A, B, C, D) para visitar, cada um uma vez, antes de voltar a O. A primeira visita tem 4 opções, a segunda 3, a terceira 2, a última 1: $4! = 24$ rotas. O professor calcula o custo de algumas: OABCDO custa 15, OBACDO custa 17, OBDACO custa 10. Para achar a mais barata com certeza, seria preciso testar todas as 24.

:::atencao Isso cresce rápido
Com 10 pontos, são $10! = 3\,628\,800$ rotas. Com 20, mais de $2 \times 10^{18}$. É por isso que o caixeiro viajante é um problema famoso em computação: testar todas as rotas fica inviável muito cedo.
:::

## Arranjo: alguns, em ordem

:::definicao Arranjo
O número de maneiras de escolher **$p$ elementos de $n$, em ordem** (sem repetir) é

$$A_{n,p} = \frac{n!}{(n - p)!}$$

Na prática: multiplique $p$ fatores decrescentes a partir de $n$. $A_{25,3} = 25 \times 24 \times 23$.
:::

:::exemplo Anagramas de 2 letras de ROMA (Aula 8)
**1. Enunciado.** Quantos "anagramas" de exatamente 2 letras podem ser formados com as letras de ROMA, sem repetir letra?

**2. Dados.** $n = 4$ letras distintas; $p = 2$ posições.

**3. O que se pede.** Quantas sequências de 2 letras.

**4. Conceito.** Arranjo: a ordem importa ("ro" e "or" são diferentes).

**5. Por que este método.** Escolhemos parte das letras ($p < n$) e a ordem muda o resultado.

**6. Cálculo.** $A_{4,2} = \dfrac{4!}{(4-2)!} = \dfrac{24}{2} = 12$.

**7. Resultado.** 12 anagramas: ro, rm, ra, or, om, oa, mr, mo, ma, ar, ao, am.

**8. Interpretação.** Cada par de letras aparece duas vezes, uma em cada ordem.

**Outro caminho.** Pelas casas: $\underline{4} \times \underline{3} = 12$.
:::

:::atencao Errata do slide
Na lista de anagramas do slide, "ao" aparece duas vezes e falta "oa". A contagem (12) está certa; é só um erro de digitação na listagem.
:::

## Combinação: alguns, sem ordem

:::definicao Combinação
O número de maneiras de escolher **$p$ elementos de $n$, sem importar a ordem**, é

$$C_{n,p} = \frac{n!}{p!\,(n - p)!}$$

Relação com o arranjo: $C_{n,p} = \dfrac{A_{n,p}}{p!}$. Cada grupo de $p$ elementos aparece $p!$ vezes no arranjo (uma vez para cada ordem), e a combinação conta o grupo uma vez só.
:::

:::exemplo Prêmios diferentes × prêmios iguais (Aula 8)
**1. Enunciado.** Três prêmios são distribuídos entre 25 alunos, no máximo um prêmio por aluno. (a) Os prêmios são diferentes: Pesquisa, Ensino e Serviço. (b) Os três prêmios são iguais ("destaque do ano"). De quantas maneiras, em cada caso?

**2. Dados.** $n = 25$, $p = 3$.

**3. O que se pede.** O número de distribuições possíveis em cada caso.

**4. Conceito.** (a) arranjo; (b) combinação.

**5. Por que este método.** Em (a), Ana em Pesquisa e Tião em Ensino é diferente de Tião em Pesquisa e Ana em Ensino: a ordem (o cargo) importa. Em (b), só importa **quem** ganhou.

**6. Cálculo.**
- (a) $A_{25,3} = 25 \times 24 \times 23 = 13\,800$.
- (b) $C_{25,3} = \dfrac{25 \times 24 \times 23}{3!} = \dfrac{13\,800}{6} = 2\,300$.

**7. Resultado.** (a) 13 800 maneiras; (b) 2 300 maneiras.

**8. Interpretação.** Cada trio de alunos premiados aparece $3! = 6$ vezes em (a), uma para cada forma de distribuir os três prêmios entre eles. Por isso (b) é exatamente (a) dividido por 6.

**Outro caminho.** Em (b), simplifique antes de multiplicar: $\frac{25 \times 24 \times 23}{6} = 25 \times 4 \times 23 = 2300$.
:::

## Combinando etapas

Quando a escolha tem partes independentes, calcule cada parte e **multiplique** (princípio multiplicativo).

:::exemplo Os jogos de videogame (Aula 8)
**1. Enunciado.** Uma coleção tem 10 jogos de esporte e 5 de luta. De quantas maneiras alguém pode pegar 3 de esporte e 2 de luta?

**2. Dados.** Esporte: $n = 10$, $p = 3$. Luta: $n = 5$, $p = 2$.

**3. O que se pede.** O número de seleções possíveis.

**4. Conceito.** Combinação em cada grupo, multiplicadas.

**5. Por que este método.** Pegar os jogos A, B, C ou C, B, A dá a mesma seleção: não importa a ordem. E a escolha dos de esporte não interfere na dos de luta.

**6. Cálculo.** $C_{10,3} = \frac{10 \times 9 \times 8}{6} = 120$; $C_{5,2} = \frac{5 \times 4}{2} = 10$; total $120 \times 10 = 1200$.

**7. Resultado.** 1 200 maneiras.

**8. Interpretação.** Para cada um dos 120 trios de esporte, há 10 duplas de luta possíveis.

**Outro caminho.** Não existe atalho seguro aqui: somar $120 + 10$ seria errado, porque as duas escolhas acontecem **juntas** (e), não uma **ou** outra.
:::

:::erro Somar quando era para multiplicar
"E" (uma coisa **e** outra, em etapas) multiplica. "Ou" (uma coisa **ou** outra, casos que não se misturam) soma. 3 de esporte **e** 2 de luta: multiplica.
:::

## Contagem a serviço da probabilidade

Com contagem, $P(A) = \frac{n(A)}{n(S)}$ funciona mesmo com espaços enormes. O cuidado é usar **o mesmo tipo de contagem** no numerador e no denominador.

:::exemplo Três bolas pretas
**1. Enunciado.** Uma urna tem 20 bolas: 10 pretas, 7 brancas e 3 azuis. Tiram-se 3 bolas sem reposição. Qual a probabilidade de as 3 serem pretas?

**2. Dados.** 20 bolas; 10 pretas; 3 retiradas sem reposição.

**3. O que se pede.** $P(\text{3 pretas})$.

**4. Conceito.** Probabilidade clássica com combinações.

**5. Por que este método.** Só importa **quais** bolas saíram, não a ordem. Todos os grupos de 3 bolas são igualmente prováveis.

**6. Cálculo.**
- $n(S) = C_{20,3} = \frac{20 \times 19 \times 18}{6} = 1140$ grupos possíveis.
- $n(A) = C_{10,3} = \frac{10 \times 9 \times 8}{6} = 120$ grupos só de pretas.
- $P = \dfrac{120}{1140} \approx 0{,}1053$.

**7. Resultado.** $P \approx 0{,}1053 \approx 10{,}5\%$.

**8. Interpretação.** Em cerca de 1 a cada 10 retiradas, as três bolas são pretas.

**Outro caminho.** Pela regra do produto (tópico 6), bola a bola: $\frac{10}{20} \times \frac{9}{19} \times \frac{8}{18} = \frac{720}{6840} \approx 0{,}1053$. Mesmo resultado.
:::

:::erro Misturar ordem e grupo
Se o denominador conta grupos ($C_{20,3}$), o numerador também tem que contar grupos. Para "2 brancas e 1 preta", o numerador é $C_{7,2} \times C_{10,1} = 21 \times 10 = 210$, e $P = \frac{210}{1140} \approx 0{,}184$. Fazendo bola a bola, $\frac{7}{20} \times \frac{6}{19} \times \frac{10}{18} \approx 0{,}061$ é a probabilidade de sair **nessa ordem** (branca, branca, preta). Como há 3 posições possíveis para a preta, a resposta é $3 \times 0{,}061 \approx 0{,}184$.
:::

:::resumo Para levar para a prova
| A ordem importa? | Usa todos? | Fórmula |
|---|---|---|
| Sim | Sim | $N!$ |
| Sim | Não | $A_{n,p} = \frac{n!}{(n-p)!}$ |
| Não | Não | $C_{n,p} = \frac{n!}{p!(n-p)!}$ |

- Etapas que acontecem juntas: multiplique. Casos separados: some.
- Na probabilidade, numerador e denominador contam do mesmo jeito (os dois com ordem, ou os dois sem).
:::
