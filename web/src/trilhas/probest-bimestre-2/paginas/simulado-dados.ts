import type { Resposta } from '../../../tipos.ts'

const t = String.raw

export interface QuestaoSimulado {
  id: string
  topico: number
  tipo: 'identificacao' | 'calculo'
  enunciado: string
  resposta: Resposta
  metodo: string
  comentario: string
}

// Todas as contas conferidas no script de valores (scratchpad). Questões inéditas, no estilo da lista e das aulas.
export const questoes: QuestaoSimulado[] = [
  {
    id: 's01',
    topico: 2,
    tipo: 'identificacao',
    enunciado: 'Uma fábrica quer saber qual de duas linhas é mais regular. A linha A produz em média 50 peças por dia; a linha B, 200. Qual medida deve usar para comparar?',
    resposta: { tipo: 'opcao', opcoes: ['Amplitude total', 'Desvio padrão', 'Coeficiente de variação', 'Média'], correta: 2 },
    metodo: 'Coeficiente de variação',
    comentario: 'Com médias muito diferentes, o desvio padrão sozinho engana: um desvio de 10 é grande para 50 e pequeno para 200. O CV divide pela média e compara em %. Menor CV, mais regular.',
  },
  {
    id: 's02',
    topico: 2,
    tipo: 'calculo',
    enunciado: 'Calcule a variância dos valores 2, 4, 6 e 8.',
    resposta: { tipo: 'numero', valor: 5, tolerancia: 0.01, exibir: '5', armadilhas: [{ valor: 20 / 3, explicacao: 'Você dividiu por n − 1 = 3. O professor divide por n = 4.' }, { valor: Math.sqrt(5), explicacao: 'Esse é o desvio padrão. A pergunta é a variância.' }] },
    metodo: 'Variância de dados brutos',
    comentario: t`$\bar{x} = 5$. Desvios: $-3, -1, 1, 3$; quadrados: $9, 1, 1, 9$; soma 20. $s^2 = \frac{20}{4} = 5$.`,
  },
  {
    id: 's03',
    topico: 3,
    tipo: 'calculo',
    enunciado: t`Calcule o desvio padrão da distribuição:

| $x_i$ | 2 | 4 | 6 |
|---|---|---|---|
| $f_i$ | 3 | 4 | 3 |`,
    resposta: {
      tipo: 'numero',
      valor: Math.sqrt(2.4),
      tolerancia: 0.01,
      exibir: t`$\sqrt{2{,}4} \approx 1{,}549$`,
      armadilhas: [
        { valor: 2.4, explicacao: 'Essa é a variância. Falta a raiz.' },
        { valor: Math.sqrt(24 / 9), explicacao: t`Você dividiu por $\sum f - 1 = 9$. Divida por $\sum f = 10$.` },
      ],
    },
    metodo: 'Desvio padrão com frequências',
    comentario: t`$\sum f = 10$; $\sum x f = 6 + 16 + 18 = 40$; $\bar{x} = 4$. $\sum f x^2 = 12 + 64 + 108 = 184$. $s^2 = \frac{184}{10} - 4^2 = 2{,}4$; $s \approx 1{,}549$.`,
  },
  {
    id: 's04',
    topico: 1,
    tipo: 'calculo',
    enunciado: t`Calcule a mediana:

| Classes | 0 ⊢ 10 | 10 ⊢ 20 | 20 ⊢ 30 |
|---|---|---|---|
| $f_i$ | 5 | 10 | 5 |`,
    resposta: { tipo: 'numero', valor: 15, tolerancia: 0.01, exibir: '15', armadilhas: [{ valor: 5, explicacao: t`Você usou o $F_i$ da própria classe (15) como $F_{ant}$. O acumulado anterior é 5.` }] },
    metodo: 'Mediana de dados agrupados',
    comentario: t`Posição $\frac{20}{2} = 10$. $F_i$: 5, 15, 20: a classe é $10 \vdash 20$, com $F_{ant} = 5$. $Md = 10 + \frac{(10 - 5) \cdot 10}{10} = 15$. Faz sentido: a distribuição é simétrica em torno de 15.`,
  },
  {
    id: 's05',
    topico: 5,
    tipo: 'identificacao',
    enunciado: 'Entre 12 candidatos, serão escolhidos um presidente, um vice e um tesoureiro. Que tipo de contagem resolve "de quantas maneiras"?',
    resposta: { tipo: 'opcao', opcoes: ['Combinação', 'Arranjo', 'Permutação dos 12', 'Soma 12 + 11 + 10'], correta: 1 },
    metodo: 'Arranjo',
    comentario: t`Cargos diferentes: Ana presidente e Beto vice é diferente do contrário. Ordem importa, escolhe-se 3 de 12: $A_{12,3} = 12 \cdot 11 \cdot 10 = 1320$.`,
  },
  {
    id: 's06',
    topico: 5,
    tipo: 'calculo',
    enunciado: 'Quantas comissões de 4 pessoas podem ser formadas com 9 candidatos?',
    resposta: { tipo: 'numero', valor: 126, tolerancia: 0, exibir: t`$C_{9,4} = 126$`, armadilhas: [{ valor: 3024, explicacao: 'Esse é o arranjo. Numa comissão sem cargos, a ordem não importa: divida por 4! = 24.' }] },
    metodo: 'Combinação',
    comentario: t`$C_{9,4} = \frac{9 \cdot 8 \cdot 7 \cdot 6}{4!} = \frac{3024}{24} = 126$.`,
  },
  {
    id: 's07',
    topico: 4,
    tipo: 'calculo',
    enunciado: 'Dois dados honestos são lançados. Qual a probabilidade de a soma ser 8?',
    resposta: {
      tipo: 'numero',
      valor: 5 / 36,
      tolerancia: 0.002,
      exibir: t`$\frac{5}{36} \approx 0{,}139$`,
      formato: 'decimal, fração ou %',
      armadilhas: [
        { valor: 1 / 11, explicacao: 'As 11 somas (2 a 12) não são igualmente prováveis. Use os 36 pares.' },
        { valor: 3 / 36, explicacao: 'Você contou {2,6}, {3,5} e {4,4} sem ordem. (2,6) e (6,2) são resultados diferentes.' },
      ],
    },
    metodo: 'Probabilidade clássica',
    comentario: t`Pares: (2,6), (3,5), (4,4), (5,3), (6,2). $P = \frac{5}{36}$.`,
  },
  {
    id: 's08',
    topico: 6,
    tipo: 'identificacao',
    enunciado: 'Cada peça tem 2% de chance de defeito, de forma independente. Qual o caminho mais curto para a probabilidade de "pelo menos uma peça defeituosa em 10"?',
    resposta: { tipo: 'opcao', opcoes: ['Somar P(1) + P(2) + ... + P(10)', '1 − P(nenhuma defeituosa)', '10 × 0,02', '0,02¹⁰'], correta: 1 },
    metodo: 'Complementar',
    comentario: t`$1 - 0{,}98^{10} \approx 0{,}183$. A soma de P(1) a P(10) dá o mesmo resultado, com 10 contas. $10 \times 0{,}02$ é a média, não uma probabilidade; $0{,}02^{10}$ é "todas defeituosas".`,
  },
  {
    id: 's09',
    topico: 6,
    tipo: 'calculo',
    enunciado: 'Uma caixa tem 5 bolas vermelhas e 3 azuis. Tiram-se 2, sem reposição. Qual a probabilidade de as duas serem vermelhas?',
    resposta: { tipo: 'numero', valor: 20 / 56, tolerancia: 0.002, exibir: t`$\frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} \approx 0{,}357$`, formato: 'decimal, fração ou %', armadilhas: [{ valor: 25 / 64, explicacao: 'Esse é o valor com reposição. Depois da 1ª vermelha, sobram 4 vermelhas em 7 bolas.' }] },
    metodo: 'Produto com probabilidade atualizada',
    comentario: t`$\frac{5}{8} \times \frac{4}{7} = \frac{5}{14} \approx 0{,}357$. Por combinação: $\frac{C_{5,2}}{C_{8,2}} = \frac{10}{28}$, o mesmo valor.`,
  },
  {
    id: 's10',
    topico: 6,
    tipo: 'calculo',
    enunciado: t`A e B são independentes, com $P(A) = 0{,}4$ e $P(B) = 0{,}5$. Quanto vale $P(A \text{ ou } B)$?`,
    resposta: {
      tipo: 'numero',
      valor: 0.7,
      tolerancia: 0.002,
      exibir: '0,4 + 0,5 − 0,2 = 0,7',
      armadilhas: [
        { valor: 0.9, explicacao: 'A e B podem acontecer juntos (são independentes, não exclusivos). Desconte P(A e B) = 0,2.' },
        { valor: 0.2, explicacao: 'Esse é P(A e B). A pergunta é "ou".' },
      ],
    },
    metodo: 'União geral com independentes',
    comentario: t`$P(A \text{ e } B) = 0{,}4 \times 0{,}5 = 0{,}2$ (independentes). $P(A \text{ ou } B) = 0{,}4 + 0{,}5 - 0{,}2 = 0{,}7$. Conferindo pelo complementar: $1 - 0{,}6 \times 0{,}5 = 0{,}7$.`,
  },
  {
    id: 's11',
    topico: 6,
    tipo: 'calculo',
    enunciado: 'Dois dados são lançados. Qual a probabilidade de a soma ser 7 ou 11?',
    resposta: { tipo: 'numero', valor: 8 / 36, tolerancia: 0.002, exibir: t`$\frac{6}{36} + \frac{2}{36} = \frac{8}{36} \approx 0{,}222$`, formato: 'decimal, fração ou %', armadilhas: [{ valor: (6 / 36) * (2 / 36), explicacao: 'A soma não pode ser 7 e 11 ao mesmo tempo: "ou" de exclusivos é soma, não produto.' }] },
    metodo: 'Soma de eventos mutuamente exclusivos',
    comentario: t`Soma 7: 6 pares. Soma 11: (5,6) e (6,5). Exclusivos: $\frac{6 + 2}{36} = \frac{2}{9}$.`,
  },
  {
    id: 's12',
    topico: 5,
    tipo: 'identificacao',
    enunciado: 'Uma urna tem 20 bolas, 10 delas pretas. Tiram-se 3, sem reposição. Para P(3 pretas), o número de pretas segue uma binomial com n = 3 e p = 0,5?',
    resposta: { tipo: 'opcao', opcoes: ['Sim, as 4 condições valem', 'Não: a probabilidade muda a cada retirada; use combinação', 'Não: há mais de dois resultados', 'Sim, porque p = 10/20'], correta: 1 },
    metodo: 'Reconhecer quando não é binomial',
    comentario: t`Sem reposição numa urna pequena, $p$ muda: $\frac{10}{20}$, depois $\frac{9}{19}$... Falha a condição 4. Use $\frac{C_{10,3}}{C_{20,3}} = \frac{120}{1140} \approx 0{,}105$ (a binomial daria 0,125).`,
  },
  {
    id: 's13',
    topico: 7,
    tipo: 'calculo',
    enunciado: t`Calcule a média $\mu$:

| $x$ | 0 | 1 | 2 |
|---|---|---|---|
| $P(x)$ | 0,2 | 0,5 | 0,3 |`,
    resposta: { tipo: 'numero', valor: 1.1, tolerancia: 0.005, exibir: '0 + 0,5 + 0,6 = 1,1', armadilhas: [{ valor: 1, explicacao: 'Essa é a média simples de 0, 1, 2. Use os pesos P(x).' }, { valor: 1.1 / 3, explicacao: 'Não divida por 3: as probabilidades já somam 1.' }] },
    metodo: 'μ = Σx·P(x)',
    comentario: t`$\mu = 0 \cdot 0{,}2 + 1 \cdot 0{,}5 + 2 \cdot 0{,}3 = 1{,}1$.`,
  },
  {
    id: 's14',
    topico: 7,
    tipo: 'calculo',
    enunciado: t`Para a mesma distribuição da questão anterior ($x$: 0, 1, 2; $P$: 0,2; 0,5; 0,3), calcule a variância $\sigma^2$.`,
    resposta: {
      tipo: 'numero',
      valor: 0.49,
      tolerancia: 0.005,
      exibir: t`$1{,}7 - 1{,}1^2 = 0{,}49$`,
      armadilhas: [
        { valor: 1.7, explicacao: t`Esse é $\sum x^2 P(x)$. Falta subtrair $\mu^2$.` },
        { valor: 0.6, explicacao: t`Você subtraiu $\mu$ (1,1) em vez de $\mu^2$ (1,21).` },
        { valor: 0.7, explicacao: 'Esse é o desvio padrão. A pergunta é a variância.' },
      ],
    },
    metodo: 'σ² = Σx²·P(x) − μ²',
    comentario: t`$\sum x^2 P(x) = 0 + 0{,}5 + 4 \cdot 0{,}3 = 1{,}7$. $\sigma^2 = 1{,}7 - 1{,}21 = 0{,}49$, e $\sigma = 0{,}7$.`,
  },
  {
    id: 's15',
    topico: 7,
    tipo: 'calculo',
    enunciado: 'Para jogar, você paga R\\$ 2,00. Com probabilidade 0,1 recebe um prêmio de R\\$ 15,00; senão, não recebe nada. Qual o valor esperado do seu ganho líquido, em reais?',
    resposta: {
      tipo: 'numero',
      valor: -0.5,
      tolerancia: 0.005,
      exibir: '13 × 0,1 + (−2) × 0,9 = −0,50',
      armadilhas: [
        { valor: 3.1, explicacao: 'Você somou a perda como positiva. Perder é ganhar −2.' },
        { valor: -0.3, explicacao: 'Você usou o prêmio inteiro (15) como ganho. Quem ganha também pagou: o ganho líquido é 13.' },
      ],
    },
    metodo: 'Valor esperado',
    comentario: t`$E = 13 \cdot 0{,}1 + (-2) \cdot 0{,}9 = 1{,}3 - 1{,}8 = -0{,}50$. Atalho: prêmio esperado $15 \cdot 0{,}1 = 1{,}5$, menos os 2 que você sempre paga.`,
  },
  {
    id: 's16',
    topico: 8,
    tipo: 'identificacao',
    enunciado: 'Um dado é lançado 10 vezes e X = número de vezes que sai 6. Qual modelo descreve X?',
    resposta: { tipo: 'opcao', opcoes: ['Binomial com n = 10 e p = 1/6', 'Binomial com n = 6 e p = 1/10', 'Não é binomial, porque o dado tem 6 faces', 'Combinação C(10, 6)'], correta: 0 },
    metodo: 'Reconhecer a binomial',
    comentario: 'Cada lançamento tem dois resultados que interessam: "sai 6" (p = 1/6) ou "não sai". 10 lançamentos fixos, independentes, p constante: binomial. Agrupar as faces em sucesso e fracasso é o que faz o dado servir.',
  },
  {
    id: 's17',
    topico: 8,
    tipo: 'calculo',
    enunciado: 'Uma moeda honesta é lançada 6 vezes. Qual a probabilidade de saírem exatamente 2 caras?',
    resposta: { tipo: 'numero', valor: 15 / 64, tolerancia: 0.002, exibir: t`$15 \cdot 0{,}5^2 \cdot 0{,}5^4 = \frac{15}{64} \approx 0{,}234$`, formato: 'decimal, fração ou %', armadilhas: [{ valor: 1 / 64, explicacao: t`Faltou o coeficiente $C_{6,2} = 15$: há 15 sequências com 2 caras.` }] },
    metodo: 'Binomial',
    comentario: t`$P(2) = \frac{6!}{4!\,2!} \cdot 0{,}5^2 \cdot 0{,}5^4 = 15 \cdot \frac{1}{64} \approx 0{,}234$.`,
  },
  {
    id: 's18',
    topico: 8,
    tipo: 'calculo',
    enunciado: 'Cada um de 4 sensores falha com probabilidade 0,2, de forma independente. Qual a probabilidade de pelo menos um falhar?',
    resposta: {
      tipo: 'numero',
      valor: 1 - 0.8 ** 4,
      tolerancia: 0.002,
      exibir: t`$1 - 0{,}8^4 = 0{,}5904$`,
      formato: 'decimal, fração ou %',
      armadilhas: [
        { valor: 0.8 ** 4, explicacao: 'Essa é a chance de nenhum falhar. "Pelo menos um" é o complementar dela.' },
        { valor: 1 - 0.2 ** 4, explicacao: 'Você fez 1 − P(todos falham). O contrário de "pelo menos um falha" é "nenhum falha".' },
        { valor: 0.8, explicacao: '4 × 0,2 = 0,8 é o número médio de falhas, não uma probabilidade.' },
      ],
    },
    metodo: 'Binomial com complementar',
    comentario: t`$P(X \geq 1) = 1 - P(0) = 1 - 0{,}8^4 = 1 - 0{,}4096 = 0{,}5904$.`,
  },
  {
    id: 's19',
    topico: 8,
    tipo: 'calculo',
    enunciado: 'Numa binomial com n = 50 e p = 0,1, qual o desvio padrão?',
    resposta: {
      tipo: 'numero',
      valor: Math.sqrt(4.5),
      tolerancia: 0.005,
      exibir: t`$\sqrt{50 \cdot 0{,}1 \cdot 0{,}9} = \sqrt{4{,}5} \approx 2{,}121$`,
      armadilhas: [
        { valor: 4.5, explicacao: 'npq = 4,5 é a variância. Tire a raiz.' },
        { valor: 5, explicacao: 'np = 5 é a média.' },
      ],
    },
    metodo: 'σ = √(npq)',
    comentario: t`$\sigma = \sqrt{npq} = \sqrt{4{,}5} \approx 2{,}12$.`,
  },
  {
    id: 's20',
    topico: 5,
    tipo: 'calculo',
    enunciado: 'De quantas maneiras 5 tarefas diferentes podem ser feitas em sequência, uma de cada vez?',
    resposta: { tipo: 'numero', valor: 120, tolerancia: 0, exibir: '5! = 120', armadilhas: [{ valor: 25, explicacao: '5 × 5 permitiria repetir tarefas. Cada posição tem uma opção a menos: 5 × 4 × 3 × 2 × 1.' }, { valor: 15, explicacao: 'Você somou 5 + 4 + 3 + 2 + 1. As etapas acontecem juntas: multiplique.' }] },
    metodo: 'Permutação',
    comentario: t`Ordenar todos os 5 elementos: $P_5 = 5! = 120$.`,
  },
]
