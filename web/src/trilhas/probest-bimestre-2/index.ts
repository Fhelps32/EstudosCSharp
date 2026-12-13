import type { Trilha } from '../../tipos.ts'
import Lista from './paginas/Lista.tsx'
import Praticar from './paginas/Praticar.tsx'
import Revisao from './paginas/Revisao.tsx'
import Simulado from './paginas/Simulado.tsx'
import { termos, topicos } from './topicos/index.ts'
import { visualizacoes } from './visualizacoes/index.ts'

// ícones 20x20 do menu
const ICONE_REVISAO = 'M4 3h9l3 3v11H4zm2 4v1.5h8V7zm0 3.5V12h8v-1.5zm0 3.5v1.5h5V14z'
const ICONE_LISTA = 'M3 4h2v2H3zm4 0h10v2H7zM3 9h2v2H3zm4 0h10v2H7zm-4 5h2v2H3zm4 0h10v2H7z'
const ICONE_PRATICAR = 'M4 2h12v16H4zm2 3v2h2V5zm4 0v2h4V5zM6 9v2h2V9zm4 0v2h4V9zm-4 4v2h2v-2zm4 0v2h4v-2z'
const ICONE_SIMULADO = 'M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm-.8 2.5v4.2l3.4 2 .8-1.3-2.7-1.6V6.5z'

const trilha: Trilha = {
  // id usado na API para separar o progresso de cada trilha (só letras minúsculas, números e hífen)
  id: 'probest-bimestre-2',
  titulo: 'Probabilidade e Estatística',
  descricao:
    'Treino de exercícios do 2º bimestre, para quem já estudou a matéria: dispersão, dados agrupados, probabilidade, contagem, regras, variáveis aleatórias e binomial. Cada resposta é corrigida na hora: se errar, o site aponta onde o erro deve estar e mostra a conta certa; se acertar, explica por quê. As lições continuam aqui para consulta.',
  foco: 'exercicios',
  dias: topicos,
  glossario: termos,
  visualizacoes,
  paginas: [
    { id: 'praticar', titulo: 'Treino de exercícios', icone: ICONE_PRATICAR, Componente: Praticar },
    { id: 'lista', titulo: 'Lista do professor', icone: ICONE_LISTA, Componente: Lista },
    { id: 'revisao', titulo: 'Revisão final', icone: ICONE_REVISAO, Componente: Revisao },
    { id: 'simulado', titulo: 'Simulado', icone: ICONE_SIMULADO, Componente: Simulado },
  ],
  modulos: [
    { titulo: 'Dispersão', descricao: 'Quanto os dados variam: amplitude, variância, desvio padrão e CV, em dados brutos e em tabelas.', unidades: [1, 2, 3] },
    { titulo: 'Probabilidade', descricao: 'Espaço amostral, contagem e as regras do complementar, da soma e do produto.', unidades: [4, 5, 6] },
    { titulo: 'Distribuições', descricao: 'Variáveis aleatórias, valor esperado e a distribuição binomial.', unidades: [7, 8] },
  ],
  prova: { data: '2026-12-07', rotulo: 'Prova do 2º bimestre' },
  textoPlano: {
    titulo: 'Plano de treino',
    subtitulo: 'Quatro rodadas, do básico ao misturado. Em cada tópico, faça os exercícios do básico ao avançado; o que errar, refaça no dia seguinte.',
  },
  plano: [
    {
      quando: 'Rodada 1',
      foco: 'Dispersão: as contas que mais caem',
      blocos: [
        { tempo: 'Tópico 1', atividade: 'Média, mediana e quartis, com e sem classes.', alvo: { unidade: 1, item: 'exercicios' } },
        { tempo: 'Tópico 2', atividade: 'Variância, desvio padrão e CV de dados soltos, dividindo por n.', alvo: { unidade: 2, item: 'exercicios' } },
        { tempo: 'Tópico 3', atividade: 'A tabela com ponto médio e as três somas.', alvo: { unidade: 3, item: 'exercicios' } },
      ],
    },
    {
      quando: 'Rodada 2',
      foco: 'Probabilidade, do espaço amostral às regras',
      blocos: [
        { tempo: 'Tópico 4', atividade: 'Espaço amostral, eventos e os 36 pares de dois dados.', alvo: { unidade: 4, item: 'exercicios' } },
        { tempo: 'Tópico 5', atividade: 'Arranjo ou combinação? A pergunta que decide a conta.', alvo: { unidade: 5, item: 'exercicios' } },
        { tempo: 'Tópico 6', atividade: 'Complementar, soma, produto, com e sem reposição.', alvo: { unidade: 6, item: 'exercicios' } },
      ],
    },
    {
      quando: 'Rodada 3',
      foco: 'Distribuições',
      blocos: [
        { tempo: 'Tópico 7', atividade: 'Tabela de x e P(x), μ, σ² e valor esperado.', alvo: { unidade: 7, item: 'exercicios' } },
        { tempo: 'Tópico 8', atividade: 'Binomial, "pelo menos" e μ = np, σ = √(npq).', alvo: { unidade: 8, item: 'exercicios' } },
      ],
    },
    {
      quando: 'Rodada 4',
      foco: 'Tudo misturado, como na prova',
      blocos: [
        { tempo: 'Treino', atividade: 'Modo um por vez, com todos os assuntos: reconhecer o método faz parte.', alvo: { pagina: 'praticar' } },
        { tempo: 'Lista', atividade: 'As 40 objetivas e as 7 de conta da lista do professor.', alvo: { pagina: 'lista' } },
        { tempo: 'Simulado', atividade: '20 questões sem consulta, com a correção comentada no fim.', alvo: { pagina: 'simulado' } },
      ],
    },
  ],
  textos: {
    unidade: 'Tópico',
    subtitulo: 'Probabilidade e Estatística · 2º bimestre',
    sigla: 'σ',
    tituloComoUsar: 'Como treinar',
    subtituloComoUsar: 'O mesmo ciclo em cada exercício. Cada tópico abre direto nos exercícios; a lição fica embaixo, para consulta.',
    comoUsar: [
      { titulo: 'Escolha um exercício', texto: 'Pelo tópico, ou no Treino de exercícios, filtrando por assunto e nível. No modo um por vez, o próximo é sorteado entre os que você ainda não resolveu.' },
      { titulo: 'Resolva no papel e corrija', texto: 'Com calculadora, como na prova. Digite a resposta de cada item e clique em Corrigir. Peça as dicas uma a uma se travar.' },
      {
        titulo: 'Errou? Leia onde está o erro',
        texto: 'O site compara o seu número com os erros comuns (dividir por n − 1, esquecer a raiz, usar arranjo no lugar de combinação...) e diz onde o erro deve estar. A correção do item mostra a conta certa e aparece sozinha depois de duas tentativas.',
      },
      { titulo: 'Acertou? Leia o porquê', texto: 'Cada item certo mostra a conta, e a resolução comentada abre sozinha. Confira se o seu caminho foi o mesmo: acertar pelo motivo errado não se repete na prova.' },
    ],
    tituloLista: 'Os 8 tópicos',
    subtituloLista: 'Cada um abre direto nos exercícios. O número no círculo conta os exercícios resolvidos.',
    nomeItem: 'exercício',
    fim: {
      titulo: 'Você resolveu todos os exercícios dos 8 tópicos.',
      texto: 'Agora o treino misturado: a lista do professor, o simulado e o modo um por vez do Treino de exercícios.',
    },
    resumo: {
      titulo: 'Seu progresso',
      subtitulo: 'Os itens em "Fazendo" e "Não comecei" são os que mais valem a sua atenção antes da prova.',
      menu: 'Progresso',
    },
    glossario: {
      subtitulo: 'Os termos do bimestre. Quando bater a dúvida "o que era isso mesmo?", procure aqui.',
      placeholder: 'Procurar um termo (ex.: variância, arranjo, binomial)',
    },
    secoes: {
      roteiro: { titulo: 'Roteiro do tópico', subtitulo: 'Uma sugestão de como dividir o tempo. Pausas curtas entre os blocos ajudam mais do que parecem.' },
      estudar: { titulo: 'O que dominar', subtitulo: 'Os conceitos que você precisa saber usar no fim do tópico.' },
      visualizacao: { titulo: 'Veja funcionando', subtitulo: 'Mexa nos controles ou avance passo a passo. Bom para entender de onde vem a conta de um exercício que você errou.' },
      licao: { titulo: 'Revisar a teoria', subtitulo: 'A lição completa, para consulta. Quando a correção de um exercício apontar um erro de conceito, o trecho certo está aqui.' },
      quiz: { titulo: 'Teste rápido', subtitulo: 'Perguntas de conceito, sem conta. Cada resposta, certa ou errada, vem com a explicação.' },
      exercicios: { titulo: 'Exercícios', subtitulo: 'Do básico ao avançado. Resolva no papel e corrija: se errar, a correção aponta onde o erro deve estar; se acertar, explica por quê.' },
    },
  },
}

export default trilha
