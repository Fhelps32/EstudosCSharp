import type { ComponentType } from 'react'
import VisBinomial from './VisBinomial.tsx'
import VisDados from './VisDados.tsx'
import VisEsperanca from './VisEsperanca.tsx'
import VisEventos from './VisEventos.tsx'
import VisOrdem from './VisOrdem.tsx'
import VisSeparatriz from './VisSeparatriz.tsx'
import VisTabelaAgrupada from './VisTabelaAgrupada.tsx'
import VisVariancia from './VisVariancia.tsx'

// visualização interativa de cada tópico (número do tópico → componente)
export const visualizacoes: Partial<Record<number, ComponentType>> = {
  1: VisSeparatriz,
  2: VisVariancia,
  3: VisTabelaAgrupada,
  4: VisDados,
  5: VisOrdem,
  6: VisEventos,
  7: VisEsperanca,
  8: VisBinomial,
}
