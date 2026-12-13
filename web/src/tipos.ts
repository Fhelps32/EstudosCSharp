import type { ComponentType } from 'react'

// Os três estados de uma tarefa. Os nomes batem com o enum StatusTarefa da API.
export type Status = 'NaoComecei' | 'Fazendo' | 'Concluido'

// progresso = { "licao-1": "Concluido", "d1-solucao": "Fazendo", ... }
export type Progresso = Record<string, Status>

export type Tema = 'branco' | 'rosa' | 'preto'

export interface Usuario {
  login: string
  nome: string
  tema: Tema
}

export type Nivel = 'facil' | 'medio' | 'desafio'

// Uma tarefa de projeto (trilha de EF Core). Regra: nada de solução pronta, só o que fazer, como conferir e uma dica.
export interface Tarefa {
  id: string
  titulo: string
  nivel: Nivel
  exercita: string[]
  resumo: string
  criterios: string[]
  dica: string
}

// ---------- Exercícios com correção (trilhas de matemática) ----------

export type NivelExercicio = 'basico' | 'intermediario' | 'avancado'

// Uma resposta errada "conhecida": o valor que sai de um erro típico e a explicação do que aconteceu.
export interface Armadilha {
  valor: number
  explicacao: string
}

export type Resposta =
  | {
      tipo: 'numero'
      valor: number
      // erro aceito; sem ele, vale 2% do valor (ou 0,0001 para valores muito pequenos)
      tolerancia?: number
      // como mostrar o gabarito: "1/4 = 0,25", "≈ 2,15" etc.
      exibir: string
      // dica de formato no campo: "decimal ou fração", "em %"
      formato?: string
      armadilhas?: Armadilha[]
    }
  | {
      tipo: 'opcao'
      opcoes: string[]
      correta: number
      // explicação curta de por que cada alternativa errada é errada (mesmo índice das opções)
      porQueNao?: Partial<Record<number, string>>
    }

export interface ItemExercicio {
  rotulo: string // "a) Amplitude total", "Variância"...
  resposta: Resposta
  // por que a resposta é essa (Markdown): aparece quando o aluno acerta e na correção do item
  porque?: string
}

export interface Exercicio {
  id: string
  titulo: string
  nivel: NivelExercicio
  enunciado: string // Markdown com fórmulas ($...$)
  itens: ItemExercicio[]
  dicas: string[] // reveladas uma a uma, antes da solução
  solucao: string // resolução completa, passo a passo (Markdown)
  metodo?: string // "Combinação", "Binomial"... mostrado na correção
  fonte?: string // "Lista do professor, Parte 2, questão 2"
}

// ---------- Teste rápido ----------

export interface Pergunta {
  pergunta: string
  opcoes: string[]
  correta: number
  explicacao: string
}

export interface AulaCurso {
  secao: number
  aulas: string
  sobre: string
}

export interface Link {
  titulo: string
  url: string
}

export interface Bloco {
  tempo: string
  atividade: string
}

// Onde o assunto está no material do professor
export interface Material {
  fonte: string // "Aula 7 · Dispersão e Variabilidade (PPTX)"
  trecho: string // "slides 8 a 10"
  sobre: string
}

export type Assunto = string

export type Prioridade = 'fundamental' | 'importante' | 'complementar'

export interface Dia {
  numero: number
  titulo: string
  resumo: string
  assunto: Assunto
  intro: string[]
  estudar: string[]
  roteiro: Bloco[]
  licao: string
  aulas: AulaCurso[]
  leituras: Link[]
  quiz: Pergunta[]
  tarefas: Tarefa[]
  // campos usados pelas trilhas de matemática
  exercicios?: Exercicio[]
  material?: Material[]
  prioridade?: Prioridade
  requisitos?: number[] // números das unidades que deveriam vir antes
}

export interface Termo {
  termo: string
  definicao: string
  frontend?: string
  dia: number
}

// ---------- Trilha ----------

// O que muda de uma trilha para outra na interface (rótulos e textos fixos).
export interface TextosTrilha {
  unidade: string // "Dia", "Aula"
  subtitulo: string // embaixo do título, na tela de login
  sigla: string // texto do ícone da aba
  comoUsar: { titulo: string; texto: string }[]
  tituloComoUsar: string
  subtituloComoUsar: string
  tituloLista: string // "Os 14 dias", "As aulas"
  subtituloLista: string
  nomeItem: string // como chamar uma tarefa/exercício no "Próximo passo"
  fim: { titulo: string; texto: string }
  resumo: { titulo: string; subtitulo: string; menu: string }
  glossario: { subtitulo: string; placeholder: string }
  // títulos e subtítulos das seções da página de uma unidade; o que faltar usa o texto padrão
  secoes?: Partial<Record<SecaoUnidade, { titulo: string; subtitulo: string }>>
}

export type SecaoUnidade = 'roteiro' | 'estudar' | 'visualizacao' | 'licao' | 'quiz' | 'curso' | 'tarefas' | 'exercicios' | 'material'

export interface PropsPagina {
  trilha: Trilha
  progresso: Progresso
  onAlterar: (id: string, status: Status) => void
  irPara: (numero: number | null, item?: string) => void
  irParaPagina: (pagina: string) => void
}

// Página própria de uma trilha (revisão final, simulado...), que aparece no menu depois das unidades.
export interface PaginaExtra {
  id: string // vira a rota: #revisao
  titulo: string
  icone: string // path SVG 20x20
  Componente: ComponentType<PropsPagina>
}

export interface Modulo {
  titulo: string
  descricao: string
  unidades: number[]
}

export interface EtapaPlano {
  quando: string // "Sexta à noite"
  foco: string
  blocos: { tempo: string; atividade: string; alvo?: { unidade?: number; pagina?: string; item?: string } }[]
}

export interface Trilha {
  id: string
  titulo: string
  descricao: string
  dias: Dia[]
  glossario: Termo[]
  visualizacoes: Partial<Record<number, ComponentType>>
  textos: TextosTrilha
  comparacoesFrontend?: boolean // mostra o botão "Front" (caixas :::frontend)
  paginas?: PaginaExtra[]
  modulos?: Modulo[]
  prova?: { data: string; rotulo: string } // data ISO (AAAA-MM-DD)
  plano?: EtapaPlano[]
  textoPlano?: { titulo: string; subtitulo: string } // título da seção do plano na página inicial
  // 'exercicios': para quem já estudou a matéria. A página de cada unidade abre nos exercícios
  // (a lição fica como consulta) e o "Próximo passo" aponta sempre para um exercício.
  foco?: 'exercicios'
}
