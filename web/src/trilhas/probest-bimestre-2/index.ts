import type { Trilha } from '../../tipos.ts'
import Lista from './paginas/Lista.tsx'
import Revisao from './paginas/Revisao.tsx'
import Simulado from './paginas/Simulado.tsx'
import { termos, topicos } from './topicos/index.ts'
import { visualizacoes } from './visualizacoes/index.ts'

// ícones 20x20 do menu
const ICONE_REVISAO = 'M4 3h9l3 3v11H4zm2 4v1.5h8V7zm0 3.5V12h8v-1.5zm0 3.5v1.5h5V14z'
const ICONE_LISTA = 'M3 4h2v2H3zm4 0h10v2H7zM3 9h2v2H3zm4 0h10v2H7zm-4 5h2v2H3zm4 0h10v2H7z'
const ICONE_SIMULADO = 'M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm-.8 2.5v4.2l3.4 2 .8-1.3-2.7-1.6V6.5z'

const trilha: Trilha = {
  // id usado na API para separar o progresso de cada trilha (só letras minúsculas, números e hífen)
  id: 'probest-bimestre-2',
  titulo: 'Probabilidade e Estatística',
  descricao:
    'O conteúdo do 2º bimestre em 8 tópicos, com base no material do professor: dispersão, dados agrupados, probabilidade, contagem, regras, variáveis aleatórias e distribuição binomial. Cada tópico tem lição, exemplos resolvidos, visualização e exercícios corrigidos na hora. No fim, a lista do professor comentada, a revisão e um simulado.',
  dias: topicos,
  glossario: termos,
  visualizacoes,
  paginas: [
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
  plano: [
    {
      quando: 'Sexta à noite',
      foco: 'Dispersão: a base que mais rende pontos',
      blocos: [
        { tempo: '1h15', atividade: 'Tópico 2: variância, desvio padrão e CV, dividindo por n.', alvo: { unidade: 2 } },
        { tempo: '1h15', atividade: 'Tópico 3: a tabela com ponto médio e as três somas.', alvo: { unidade: 3 } },
      ],
    },
    {
      quando: 'Sábado',
      foco: 'Probabilidade, do espaço amostral às regras',
      blocos: [
        { tempo: '1h', atividade: 'Tópico 1: mediana e quartis com classes (cai na Parte 2 da lista).', alvo: { unidade: 1 } },
        { tempo: '1h30', atividade: 'Tópico 4: espaço amostral e os 36 pares de dois dados.', alvo: { unidade: 4 } },
        { tempo: '2h', atividade: 'Tópico 5: arranjo × combinação e a urna de 20 bolas.', alvo: { unidade: 5 } },
        { tempo: '2h15', atividade: 'Tópico 6: complementar, soma, produto, com e sem reposição.', alvo: { unidade: 6 } },
      ],
    },
    {
      quando: 'Domingo',
      foco: 'Distribuições e a lista do professor',
      blocos: [
        { tempo: '2h', atividade: 'Tópico 7: tabela de x e P(x), μ, σ² e valor esperado.', alvo: { unidade: 7 } },
        { tempo: '2h30', atividade: 'Tópico 8: binomial, "pelo menos" e μ = np, σ = √(npq).', alvo: { unidade: 8 } },
        { tempo: '2h', atividade: 'Lista do professor: as 40 objetivas e as 7 de conta.', alvo: { pagina: 'lista' } },
        { tempo: '1h30', atividade: 'Simulado, sem consulta, e a correção comentada.', alvo: { pagina: 'simulado' } },
      ],
    },
    {
      quando: 'Segunda, antes da prova',
      foco: 'Só revisar, nada de assunto novo',
      blocos: [
        { tempo: '30 min', atividade: 'Revisão final: formulário com condições, "qual método usar" e erros comuns.', alvo: { pagina: 'revisao' } },
        { tempo: '15 min', atividade: 'Refazer as questões que errou no simulado.', alvo: { pagina: 'simulado' } },
      ],
    },
  ],
  textos: {
    unidade: 'Tópico',
    subtitulo: 'Probabilidade e Estatística · 2º bimestre',
    sigla: 'σ',
    tituloComoUsar: 'Como usar este guia',
    subtituloComoUsar: 'O mesmo ciclo em todos os tópicos. O plano até a prova está logo abaixo.',
    comoUsar: [
      {
        titulo: 'Leia a lição',
        texto: 'Com papel e calculadora. Em cada exemplo resolvido, tente decidir o método antes de ler a resolução: é a habilidade que a prova mais cobra.',
      },
      { titulo: 'Mexa na visualização', texto: 'Cada tópico tem uma. Ela mostra o porquê das fórmulas: mude os valores e veja o que acontece.' },
      { titulo: 'Faça o teste rápido', texto: 'Sem consultar. Se errar, volte ao trecho da lição antes de ir para os exercícios.' },
      {
        titulo: 'Resolva os exercícios',
        texto: 'No papel, e digite a resposta para corrigir. Peça as dicas uma a uma antes de abrir a resolução. Se errar de um jeito comum, a correção diz qual foi o erro.',
      },
    ],
    tituloLista: 'Os 8 tópicos',
    subtituloLista: 'Na ordem em que um depende do outro. O selo mostra a prioridade de cada um para a prova.',
    nomeItem: 'exercício',
    fim: {
      titulo: 'Você passou pelos 8 tópicos.',
      texto: 'Agora a lista do professor, o simulado e, na véspera, a revisão final.',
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
      visualizacao: { titulo: 'Veja funcionando', subtitulo: 'Mexa nos controles ou avance passo a passo. Se algo não fizer sentido agora, volte aqui depois da lição.' },
      licao: { titulo: 'A lição', subtitulo: 'Leia com calma, na ordem, com papel e calculadora. Refaça as contas dos exemplos em vez de só ler.' },
      quiz: { titulo: 'Teste rápido', subtitulo: 'Responda sem consultar. Errar aqui é bom: mostra o que vale reler antes dos exercícios.' },
      exercicios: { titulo: 'Exercícios', subtitulo: 'Do básico ao avançado. Resolva no papel, digite a resposta e use as dicas antes da resolução.' },
    },
  },
}

export default trilha
