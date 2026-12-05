import type { Trilha } from '../../tipos.ts'
import { dias, termos } from './dias/index.ts'
import { visualizacoes } from './visualizacoes/index.ts'

const trilha: Trilha = {
  // id usado na API para separar o progresso de cada trilha (só letras minúsculas, números e hífen)
  id: 'efcore-14-dias',
  titulo: 'EF Core em 14 dias',
  descricao:
    'Duas semanas para ir do zero no .NET a uma API completa: C#, banco de dados, EF Core a fundo, Clean Architecture e ASP.NET Core Web API, construindo a OficinaPro um pouco por dia.',
  dias,
  glossario: termos,
  visualizacoes,
  comparacoesFrontend: true,
  textos: {
    unidade: 'Dia',
    subtitulo: 'Estudos C# · EF Core, Clean Architecture e Web API',
    sigla: 'C#',
    tituloComoUsar: 'Como usar este guia',
    subtituloComoUsar: 'O mesmo ciclo todos os dias. Reserve umas 6 horas e siga o roteiro de cada dia.',
    comoUsar: [
      {
        titulo: 'Leia a lição',
        texto:
          'Devagar, na ordem, digitando os exemplos. Basta saber programar o básico em qualquer linguagem. As caixas azuis "Para quem vem do frontend" comparam com JavaScript e React; são opcionais, e o botão Front no topo as esconde.',
      },
      { titulo: 'Faça o teste rápido', texto: 'Sem consultar. Se errar, volte ao trecho da lição antes de ir para o código.' },
      {
        titulo: 'Construa a OficinaPro',
        texto: 'Cada dia traz uma demanda do cliente. Você escreve todo o código; a dica aponta o caminho, nunca a resposta.',
      },
      {
        titulo: 'Peça a homologação',
        texto:
          'Ao terminar as tarefas do dia, peça a alguém no papel de cliente (um colega, um mentor ou um assistente de IA) para revisar pelos critérios de aceite e "aceitar a entrega".',
      },
    ],
    tituloLista: 'Os 14 dias',
    subtituloLista: 'C# e banco de dados primeiro, depois EF Core a fundo, Clean Architecture e, por fim, a Web API. Clique para abrir.',
    nomeItem: 'tarefa do projeto OficinaPro',
    fim: {
      titulo: 'Você terminou os 14 dias.',
      texto: 'Hora da homologação final da OficinaPro: peça a quem faz o papel de cliente para revisar.',
    },
    resumo: {
      titulo: 'Resumo da quinzena',
      subtitulo: 'Os itens em "Fazendo" e "Não comecei" são os que mais valem a sua atenção antes da homologação final.',
      menu: 'Resumo da quinzena',
    },
    glossario: {
      subtitulo: 'Os termos que aparecem durante os 14 dias. Quando bater a dúvida "o que era isso mesmo?", procure aqui.',
      placeholder: 'Procurar um termo (ex.: DbContext, middleware, DTO)',
    },
  },
}

export default trilha
