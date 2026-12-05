import type { Dia, Termo } from '../../../tipos.ts'
import licao from '../licoes/topico-05.md?raw'

const t = String.raw

const ORDEM_NAO_IMPORTA = 'Você contou com ordem (arranjo), mas aqui trocar a ordem dos escolhidos não gera um resultado novo: é combinação. Divida pelo número de ordens, p!.'
const ORDEM_IMPORTA = 'Você contou sem ordem (combinação), mas aqui os escolhidos ocupam posições ou cargos diferentes: a ordem importa, é arranjo.'
const EM_ORDEM = 'Esse é o valor para as bolas saírem numa ordem **específica**. "Duas de uma cor e uma de outra" vale em qualquer ordem: multiplique pelo número de posições possíveis para a bola diferente (3), ou use combinações.'

export const topico05: Dia = {
  numero: 5,
  titulo: 'Contagem: arranjo, permutação e combinação',
  resumo: 'Como contar resultados sem listar: princípio multiplicativo, N!, arranjo e combinação, e a pergunta "a ordem importa?".',
  assunto: 'Probabilidade',
  prioridade: 'fundamental',
  requisitos: [4],
  intro: [
    'Para usar P(A) = n(A)/n(S) é preciso saber quantos resultados existem. Com dois dados, dá para listar; com 3 bolas tiradas de 20, são 1140 grupos. A contagem resolve isso com três fórmulas, e o formulário da prova traz arranjo e combinação.',
    'A habilidade que mais conta aqui não é fazer a conta, é decidir qual fórmula usar. Por isso todos os exercícios têm uma pergunta escondida: a ordem importa ou não?',
  ],
  estudar: [
    'Princípio multiplicativo (princípio básico da contagem)',
    'Permutação: N! maneiras de ordenar N elementos',
    'Arranjo A(n,p) = n!/(n−p)!: escolher p de n, com ordem',
    'Combinação C(n,p) = n!/(p!(n−p)!): escolher p de n, sem ordem',
    'Quando multiplicar ("e") e quando somar ("ou")',
    'Usar contagem para calcular probabilidades (urna, códigos)',
  ],
  roteiro: [
    { tempo: '0h00 – 0h40', atividade: 'Ler a lição. Para cada exemplo, decida "a ordem importa?" antes de ler a resolução.' },
    { tempo: '0h40 – 0h55', atividade: 'Visualização: ligue e desligue a ordem e veja o 12 virar 6.' },
    { tempo: '0h55 – 2h00', atividade: 'Teste rápido e exercícios, incluindo a urna da lista de Exercícios de Probabilidades.' },
  ],
  licao,
  aulas: [],
  leituras: [],
  material: [
    { fonte: 'Aula 8 · Contagem (PPTX)', trecho: 'slides 1 a 5', sobre: 'Princípio básico da contagem: construções × fachadas, dado × moeda, dois dados.' },
    { fonte: 'Aula 8 · Contagem (PPTX)', trecho: 'slide 6', sobre: 'Caixeiro viajante e permutação (4! = 24 rotas).' },
    { fonte: 'Aula 8 · Contagem (PPTX)', trecho: 'slides 7 a 10', sobre: 'Arranjo: anagramas de ROMA e prêmios diferentes para 25 alunos. No slide 7, "ao" aparece duas vezes e falta "oa".' },
    { fonte: 'Aula 8 · Contagem (PPTX)', trecho: 'slides 11 e 12', sobre: 'Combinação: prêmios iguais (2300) e jogos de videogame (1200).' },
    { fonte: 'Exercícios de Probabilidades (DOCX)', trecho: 'questão 5', sobre: 'Urna com 10 pretas, 7 brancas e 3 azuis: resolvida no exercício avançado.' },
    { fonte: 'Lista do 2º bimestre · Parte 2', trecho: 'questão 4', sobre: 'Códigos com letras e números sem repetição.' },
  ],
  quiz: [
    {
      pergunta: 'De quantas maneiras 10 corredores podem ocupar o pódio (ouro, prata e bronze)?',
      opcoes: ['$C_{10,3} = 120$', '$A_{10,3} = 720$', t`$10! = 3\,628\,800$`, t`$10 \times 3 = 30$`],
      correta: 1,
      explicacao: t`Ouro para Ana e prata para Bia é diferente do contrário: a ordem importa. $A_{10,3} = 10 \times 9 \times 8 = 720$.`,
    },
    {
      pergunta: 'De quantas maneiras se forma uma comissão de 3 pessoas entre 10?',
      opcoes: ['$C_{10,3} = 120$', '$A_{10,3} = 720$', '$3! = 6$', '$10^3 = 1000$'],
      correta: 0,
      explicacao: t`Numa comissão, só importa quem está nela, não a ordem: $C_{10,3} = \frac{720}{3!} = 120$.`,
    },
    {
      pergunta: 'Qual a relação entre arranjo e combinação de $n$ elementos tomados $p$ a $p$?',
      opcoes: [t`$C_{n,p} = A_{n,p} \times p!$`, t`$C_{n,p} = \frac{A_{n,p}}{p!}$`, '$C_{n,p} = A_{n,p} - p$', 'Não há relação'],
      correta: 1,
      explicacao: t`Cada grupo de $p$ elementos aparece $p!$ vezes no arranjo (uma por ordem). A combinação conta cada grupo uma vez: divide por $p!$.`,
    },
    {
      pergunta: 'Quanto vale $0!$?',
      opcoes: ['0', '1', 'Não é definido', 'Infinito'],
      correta: 1,
      explicacao: t`Por convenção, $0! = 1$. É o que faz $A_{n,n} = \frac{n!}{0!} = n!$ e $C_{n,n} = 1$ funcionarem.`,
    },
    {
      pergunta: 'Uma loja tem 5 modelos de camisa e 4 de calça. Quantos conjuntos (1 camisa e 1 calça) dá para montar?',
      opcoes: ['9', '20', '$C_{9,2} = 36$', '$A_{9,2} = 72$'],
      correta: 1,
      explicacao: t`Duas etapas que acontecem juntas ("e"): princípio multiplicativo, $5 \times 4 = 20$. Somar (9) seria escolher uma camisa **ou** uma calça.`,
    },
  ],
  tarefas: [],
  exercicios: [
    {
      id: 't5-contagens-basicas',
      titulo: 'Três contagens',
      nivel: 'basico',
      enunciado: 'Calcule:',
      itens: [
        { rotulo: 'a) Quantas sequências diferentes se formam com as 4 letras de ROMA, usando todas?', resposta: { tipo: 'numero', valor: 24, tolerancia: 0, exibir: '$4! = 24$', armadilhas: [{ valor: 12, explicacao: t`12 é $A_{4,2}$, os anagramas de **2** letras. Aqui são as 4 letras: $4! = 4 \times 3 \times 2 \times 1$.` }] } },
        {
          rotulo: 'b) Quantas senhas de 3 letras diferentes podem ser feitas com A, B, C, D e E?',
          resposta: {
            tipo: 'numero',
            valor: 60,
            tolerancia: 0,
            exibir: t`$A_{5,3} = 5 \times 4 \times 3 = 60$`,
            armadilhas: [
              { valor: 125, explicacao: t`Você permitiu repetir letras ($5 \times 5 \times 5$). O enunciado pede letras **diferentes**: a cada posição, uma opção a menos.` },
              { valor: 10, explicacao: 'Senha ABC é diferente de CBA: a ordem importa. ' + ORDEM_IMPORTA },
            ],
          },
        },
        { rotulo: 'c) Um dado e uma moeda são lançados. Quantos resultados possíveis?', resposta: { tipo: 'numero', valor: 12, tolerancia: 0, exibir: t`$6 \times 2 = 12$`, armadilhas: [{ valor: 8, explicacao: 'Você somou (6 + 2). Dado **e** moeda acontecem juntos: multiplique.' }] } },
      ],
      dicas: ['Em (a), todas as letras são usadas e a ordem importa: é permutação.', 'Em (b), desenhe 3 casas: quantas letras cabem na 1ª? E na 2ª, depois de usar uma?'],
      solucao: t`**a)** Permutação de 4 letras distintas: $4! = 24$.

**b)** Ordem importa (senha), sem repetição, 3 de 5: $A_{5,3} = \frac{5!}{2!} = 5 \times 4 \times 3 = 60$.

**c)** Princípio multiplicativo, como no exemplo 2 da Aula 8: $6 \times 2 = 12$ resultados, de (1, cara) a (6, coroa).`,
      metodo: 'Princípio multiplicativo, permutação e arranjo',
    },
    {
      id: 't5-equipes',
      titulo: 'Montando equipes de software',
      nivel: 'intermediario',
      enunciado: 'Uma empresa tem 8 programadores, entre eles a Ana.',
      itens: [
        { rotulo: 'a) Quantas equipes de 3 programadores podem ser formadas?', resposta: { tipo: 'numero', valor: 56, tolerancia: 0, exibir: t`$C_{8,3} = 56$`, armadilhas: [{ valor: 336, explicacao: 'Uma equipe {Ana, Beto, Caio} é a mesma em qualquer ordem. ' + ORDEM_NAO_IMPORTA }] } },
        {
          rotulo: 'b) De quantas maneiras se escolhem um líder técnico, um revisor e um testador (pessoas diferentes)?',
          resposta: { tipo: 'numero', valor: 336, tolerancia: 0, exibir: t`$A_{8,3} = 8 \times 7 \times 6 = 336$`, armadilhas: [{ valor: 56, explicacao: 'Ana líder e Beto revisor é diferente de Beto líder e Ana revisora. ' + ORDEM_IMPORTA }] },
        },
        {
          rotulo: 'c) Quantas equipes de 3 têm a Ana?',
          resposta: {
            tipo: 'numero',
            valor: 21,
            tolerancia: 0,
            exibir: t`$C_{7,2} = 21$`,
            armadilhas: [
              { valor: 28, explicacao: t`Você fez $C_{8,2}$. Com a Ana já garantida, sobram **7** pessoas para as 2 vagas restantes.` },
              { valor: 56, explicacao: 'Essas são todas as equipes, com ou sem a Ana.' },
            ],
          },
        },
      ],
      dicas: [
        'Para cada item, pergunte: trocar a ordem das pessoas escolhidas muda o resultado?',
        'Em (c), coloque a Ana na equipe primeiro. Quantas vagas e quantas pessoas sobram?',
      ],
      solucao: t`**a)** Equipe sem cargos: combinação. $C_{8,3} = \frac{8 \times 7 \times 6}{3!} = \frac{336}{6} = 56$.

**b)** Cargos diferentes: arranjo. $A_{8,3} = 8 \times 7 \times 6 = 336$. Repare que $336 = 56 \times 3!$: cada equipe de (a) pode distribuir os 3 cargos de $3! = 6$ maneiras.

**c)** A Ana ocupa uma vaga. Sobram 2 vagas para 7 pessoas, sem ordem: $C_{7,2} = \frac{7 \times 6}{2} = 21$.

**Conferência de (c).** Equipes **sem** a Ana: $C_{7,3} = 35$. Com a Ana + sem a Ana $= 21 + 35 = 56$, o total de (a).`,
      metodo: 'Arranjo × combinação',
    },
    {
      id: 't5-urna',
      titulo: 'A urna de 20 bolas',
      nivel: 'avancado',
      fonte: 'Exercícios de Probabilidades, questão 5',
      enunciado: t`Uma urna contém 20 bolas: 10 pretas, 7 brancas e 3 azuis. Retirando 3 bolas consecutivamente e sem reposição, determine a probabilidade de se tirar:`,
      itens: [
        { rotulo: 'a) 3 bolas pretas', resposta: { tipo: 'numero', valor: 0.10526, tolerancia: 0.001, exibir: t`$\frac{C_{10,3}}{C_{20,3}} = \frac{120}{1140} \approx 0{,}1053$`, armadilhas: [{ valor: 0.125, explicacao: t`Você fez $\left(\frac{10}{20}\right)^3$, como se houvesse reposição. Sem reposição, depois de tirar uma preta sobram 9 pretas em 19 bolas.` }] } },
        { rotulo: 'b) 3 bolas brancas', resposta: { tipo: 'numero', valor: 0.0307, tolerancia: 0.0005, exibir: t`$\frac{C_{7,3}}{1140} = \frac{35}{1140} \approx 0{,}0307$`, armadilhas: [{ valor: 0.042875, explicacao: t`Você fez $\left(\frac{7}{20}\right)^3$, como se houvesse reposição.` }] } },
        { rotulo: 'c) 3 bolas azuis', resposta: { tipo: 'numero', valor: 0.000877, tolerancia: 0.00002, exibir: t`$\frac{C_{3,3}}{1140} = \frac{1}{1140} \approx 0{,}00088$` } },
        { rotulo: 'd) Duas brancas e uma preta', resposta: { tipo: 'numero', valor: 0.18421, tolerancia: 0.001, exibir: t`$\frac{C_{7,2} \cdot C_{10,1}}{1140} = \frac{210}{1140} \approx 0{,}1842$`, armadilhas: [{ valor: 0.0614, explicacao: EM_ORDEM }] } },
        { rotulo: 'e) Duas pretas e uma branca', resposta: { tipo: 'numero', valor: 0.27632, tolerancia: 0.001, exibir: t`$\frac{C_{10,2} \cdot C_{7,1}}{1140} = \frac{315}{1140} \approx 0{,}2763$`, armadilhas: [{ valor: 0.0921, explicacao: EM_ORDEM }] } },
        { rotulo: 'f) Duas pretas e uma azul', resposta: { tipo: 'numero', valor: 0.11842, tolerancia: 0.001, exibir: t`$\frac{C_{10,2} \cdot C_{3,1}}{1140} = \frac{135}{1140} \approx 0{,}1184$`, armadilhas: [{ valor: 0.0395, explicacao: EM_ORDEM }] } },
        {
          rotulo: 'g) Uma bola de cada cor',
          resposta: {
            tipo: 'numero',
            valor: 0.18421,
            tolerancia: 0.001,
            exibir: t`$\frac{10 \cdot 7 \cdot 3}{1140} = \frac{210}{1140} \approx 0{,}1842$`,
            armadilhas: [{ valor: 0.0307, explicacao: t`Esse é o valor para uma ordem específica (por exemplo preta, branca, azul). Com 3 cores diferentes, há $3! = 6$ ordens: multiplique por 6, ou conte grupos.` }],
          },
        },
      ],
      dicas: [
        t`Como só importa **quais** bolas saíram, conte grupos: $n(S) = C_{20,3} = 1140$.`,
        t`Para "duas brancas e uma preta": escolha as 2 brancas entre 7 **e** a preta entre 10, e multiplique: $C_{7,2} \times C_{10,1}$.`,
        t`Confira com o produto bola a bola: (a) $\frac{10}{20} \cdot \frac{9}{19} \cdot \frac{8}{18}$ deve dar o mesmo que $\frac{120}{1140}$.`,
      ],
      solucao: t`**Espaço amostral.** Grupos de 3 bolas entre 20: $C_{20,3} = \frac{20 \times 19 \times 18}{6} = 1140$, todos igualmente prováveis.

| Item | Favoráveis | Conta | $P$ |
|---|---|---|---|
| a) 3 pretas | $C_{10,3}$ | 120 | 0,1053 |
| b) 3 brancas | $C_{7,3}$ | 35 | 0,0307 |
| c) 3 azuis | $C_{3,3}$ | 1 | 0,00088 |
| d) 2 brancas e 1 preta | $C_{7,2} \cdot C_{10,1}$ | $21 \times 10 = 210$ | 0,1842 |
| e) 2 pretas e 1 branca | $C_{10,2} \cdot C_{7,1}$ | $45 \times 7 = 315$ | 0,2763 |
| f) 2 pretas e 1 azul | $C_{10,2} \cdot C_{3,1}$ | $45 \times 3 = 135$ | 0,1184 |
| g) uma de cada | $10 \cdot 7 \cdot 3$ | 210 | 0,1842 |

**O outro caminho (bola a bola).** Em (d), a ordem B, B, P tem probabilidade $\frac{7}{20} \cdot \frac{6}{19} \cdot \frac{10}{18} \approx 0{,}0614$. A preta pode sair em 1º, 2º ou 3º: são 3 ordens com a mesma chance, $3 \times 0{,}0614 = 0{,}1842$. Os dois caminhos concordam.

**Sobre o enunciado.** "Consecutivamente" descreve como as bolas são tiradas (uma após a outra, sem devolver), não exige uma ordem de cores. Se a questão quisesse uma ordem, diria "a primeira branca, a segunda...". Na prova, se houver dúvida, escreva a interpretação que usou.`,
      metodo: 'Probabilidade com combinações (sem reposição)',
    },
    {
      id: 't5-codigos',
      titulo: 'Códigos de produtos',
      nivel: 'avancado',
      fonte: 'Base da questão 4 da Parte 2 da lista',
      enunciado: t`Os códigos de uma agropecuária têm **duas letras** (escolhidas entre A, B, C, D, E) seguidas de **três algarismos** (escolhidos entre 1 e 9), sem letras repetidas e sem algarismos repetidos. Exemplo: BE-274.`,
      itens: [
        { rotulo: 'a) Quantos códigos existem?', resposta: { tipo: 'numero', valor: 10080, tolerancia: 0, exibir: t`$A_{5,2} \times A_{9,3} = 20 \times 504 = 10\,080$`, armadilhas: [{ valor: 840, explicacao: t`Você usou combinações ($C_{5,2} \times C_{9,3} = 10 \times 84$). Num código, BE-274 é diferente de EB-472: a ordem importa.` }] } },
        { rotulo: 'b) Quantos começam com vogal?', resposta: { tipo: 'numero', valor: 4032, tolerancia: 0, exibir: t`$2 \times 4 \times 504 = 4032$` } },
        {
          rotulo: 'c) Probabilidade de um código sorteado começar com vogal e terminar com algarismo par',
          resposta: {
            tipo: 'numero',
            valor: 8 / 45,
            tolerancia: 0.003,
            exibir: t`$\frac{2}{5} \times \frac{4}{9} = \frac{8}{45} \approx 0{,}178$`,
            formato: 'decimal, fração ou %',
            armadilhas: [{ valor: 2 / 5 + 4 / 9, explicacao: 'Você somou as probabilidades. "Começar com vogal **e** terminar com par" pede o produto (as letras e os números são escolhidos de forma independente).' }],
          },
        },
      ],
      dicas: [
        t`Letras: 2 posições, 5 opções, sem repetir, com ordem. Números: 3 posições, 9 opções, sem repetir, com ordem.`,
        'Para (b): a 1ª letra só pode ser A ou E (2 opções); a 2ª, qualquer uma das 4 restantes.',
        t`Para (c): por simetria, cada letra tem a mesma chance de estar na 1ª posição ($\frac{2}{5}$ de ser vogal), e cada algarismo, de estar na última ($\frac{4}{9}$ de ser par).`,
      ],
      solucao: t`**a)** Letras: $A_{5,2} = 5 \times 4 = 20$. Algarismos: $A_{9,3} = 9 \times 8 \times 7 = 504$. Total: $20 \times 504 = 10\,080$.

**b)** 1ª letra vogal (A ou E): 2 opções; 2ª letra: 4 restantes; algarismos: 504. Total: $2 \times 4 \times 504 = 4032$. Note que $\frac{4032}{10080} = \frac{2}{5}$.

**c)** Terminar com par: o último algarismo é 2, 4, 6 ou 8 (4 opções), e os outros dois são escolhidos entre os 8 restantes: $8 \times 7 \times 4 = 224$ terminações. Com vogal no início: $2 \times 4 \times 224 = 1792$ códigos.
$$P = \frac{1792}{10\,080} = \frac{8}{45} \approx 0{,}178 \approx 18\%$$

**Atalho.** As letras e os números são independentes: $P = \frac{2}{5} \times \frac{4}{9} = \frac{8}{45}$. É a resposta da questão 4 da Parte 2 (alternativa 18%).

**Ambiguidade.** O enunciado da lista não diz explicitamente que as letras vêm antes dos números; "iniciado por uma vogal e terminado por um número par" só faz sentido assim. Usamos essa leitura.`,
      metodo: 'Arranjo + probabilidade de eventos independentes',
    },
  ],
}

export const termos05: Termo[] = [
  { termo: 'Princípio multiplicativo', definicao: t`Se uma etapa tem $m$ maneiras e outra, $n$ maneiras, as duas juntas têm $m \times n$. Também chamado princípio básico da contagem.`, dia: 5 },
  { termo: 'Permutação', definicao: t`Cada ordenação de um conjunto. $N$ elementos distintos têm $N!$ permutações.`, dia: 5 },
  { termo: 'Fatorial (n!)', definicao: t`$n! = n \times (n-1) \times \dots \times 1$, com $0! = 1$.`, dia: 5 },
  { termo: 'Arranjo', definicao: t`Escolha de $p$ entre $n$ elementos em que a ordem importa: $A_{n,p} = \frac{n!}{(n-p)!}$.`, dia: 5 },
  { termo: 'Combinação', definicao: t`Escolha de $p$ entre $n$ elementos em que a ordem não importa: $C_{n,p} = \frac{n!}{p!(n-p)!}$.`, dia: 5 },
]
