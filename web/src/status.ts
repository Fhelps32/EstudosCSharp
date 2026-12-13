import type { Dia, Progresso, Status, Trilha } from './tipos.ts'

export const STATUS: Record<Status, { rotulo: string; ponto: string }> = {
  NaoComecei: { rotulo: 'Não comecei', ponto: 'bg-borda' },
  Fazendo: { rotulo: 'Fazendo', ponto: 'bg-amber-500' },
  Concluido: { rotulo: 'Concluído', ponto: 'bg-destaque' },
}

export const ORDEM_STATUS: Status[] = ['NaoComecei', 'Fazendo', 'Concluido']

export const statusDe = (progresso: Progresso, id: string): Status => progresso[id] ?? 'NaoComecei'

// A lição de cada dia também conta como um item: "li a lição inteira".
export const idLicao = (dia: Dia) => `licao-${dia.numero}`

// Tarefas (projeto) e exercícios (com correção) têm o mesmo papel no progresso.
export interface Atividade {
  id: string
  titulo: string
  ancora: string // id do elemento na página
}

export const atividadesDoDia = (dia: Dia): Atividade[] => [
  ...dia.tarefas.map((t) => ({ id: t.id, titulo: t.titulo, ancora: `t-${t.id}` })),
  ...(dia.exercicios ?? []).map((e) => ({ id: e.id, titulo: e.titulo, ancora: `t-${e.id}` })),
]

// Com o foco em exercícios (quem já estudou a matéria), a unidade conta só os exercícios; a lição vira consulta.
export const itensDoDia = (dia: Dia, foco?: Trilha['foco']) => {
  const atividades = atividadesDoDia(dia).map((a) => a.id)
  return foco === 'exercicios' && atividades.length > 0 ? atividades : [idLicao(dia), ...atividades]
}

export const contarConcluidos = (ids: string[], progresso: Progresso) =>
  ids.filter((id) => statusDe(progresso, id) === 'Concluido').length

export function pctDia(dia: Dia, progresso: Progresso, foco?: Trilha['foco']) {
  const ids = itensDoDia(dia, foco)
  return (contarConcluidos(ids, progresso) / ids.length) * 100
}

export interface Proximo {
  dia: Dia
  atividade: Atividade | null // null = o próximo passo é ler a lição
}

// O que fazer agora: primeiro algo em andamento; senão, o primeiro item não começado (lição antes das tarefas).
// Com o foco em exercícios, só os exercícios entram na conta.
export function proximoPasso(dias: Dia[], progresso: Progresso, foco?: Trilha['foco']): Proximo | null {
  const todos = dias.flatMap((d) => [
    ...(foco === 'exercicios' && atividadesDoDia(d).length > 0 ? [] : [{ dia: d, atividade: null, id: idLicao(d) }]),
    ...atividadesDoDia(d).map((a) => ({ dia: d, atividade: a, id: a.id })),
  ])
  const achado =
    todos.find((x) => statusDe(progresso, x.id) === 'Fazendo') ??
    todos.find((x) => statusDe(progresso, x.id) === 'NaoComecei')
  return achado ? { dia: achado.dia, atividade: achado.atividade } : null
}

// Unidades pedidas antes desta que ainda não foram concluídas (lição lida e todos os itens feitos).
export function requisitosPendentes(dia: Dia, dias: Dia[], progresso: Progresso): Dia[] {
  return (dia.requisitos ?? [])
    .map((n) => dias.find((d) => d.numero === n))
    .filter((d): d is Dia => !!d && statusDe(progresso, idLicao(d)) !== 'Concluido')
}
