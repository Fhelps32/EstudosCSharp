import type { Dia, Termo } from '../../../tipos.ts'
import { topico01, termos01 } from './topico01.ts'
import { topico02, termos02 } from './topico02.ts'
import { topico03, termos03 } from './topico03.ts'
import { topico04, termos04 } from './topico04.ts'
import { topico05, termos05 } from './topico05.ts'
import { topico06, termos06 } from './topico06.ts'
import { topico07, termos07 } from './topico07.ts'
import { topico08, termos08 } from './topico08.ts'
import { treino } from './treino.ts'

// os exercícios de treino (treino.ts) entram no fim dos exercícios de cada tópico
export const topicos: Dia[] = [topico01, topico02, topico03, topico04, topico05, topico06, topico07, topico08].map((d) => ({
  ...d,
  exercicios: [...(d.exercicios ?? []), ...(treino[d.numero] ?? [])],
}))

export const termos: Termo[] = [...termos01, ...termos02, ...termos03, ...termos04, ...termos05, ...termos06, ...termos07, ...termos08].sort((a, b) =>
  a.termo.localeCompare(b.termo, 'pt-BR'),
)
