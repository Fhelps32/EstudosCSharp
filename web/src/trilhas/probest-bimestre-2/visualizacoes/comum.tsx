import type { ReactNode } from 'react'

// Moldura das visualizações interativas (as de passo a passo usam o Visualizador).
// Mesmo visual do Visualizador: título em cima, conteúdo, e uma faixa de controles embaixo.
export function Painel({ titulo, descricao, controles, children }: { titulo: string; descricao?: string; controles?: ReactNode; children: ReactNode }) {
  return (
    <div data-sem-atalho className="overflow-hidden rounded-2xl border border-borda bg-superficie shadow-sm">
      <div className="border-b border-borda px-5 py-4 sm:px-6">
        <h3 className="font-display text-xl font-bold text-texto">{titulo}</h3>
        {descricao && <p className="mt-1 text-suave">{descricao}</p>}
      </div>
      <div className="p-5 sm:p-6">{children}</div>
      {controles && <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-borda px-5 py-4 sm:px-6">{controles}</div>}
    </div>
  )
}

export function Deslizante({
  rotulo,
  valor,
  min,
  max,
  passo = 1,
  onChange,
  mostrar,
}: {
  rotulo: string
  valor: number
  min: number
  max: number
  passo?: number
  onChange: (v: number) => void
  mostrar?: string
}) {
  return (
    <label className="flex min-w-48 flex-1 items-center gap-3 text-sm text-texto">
      <span className="shrink-0 font-medium">{rotulo}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={passo}
        value={valor}
        onChange={(e) => onChange(Number(e.target.value))}
        className="min-w-20 flex-1 accent-destaque"
      />
      <span className="w-14 shrink-0 text-right font-mono text-suave">{mostrar ?? valor}</span>
    </label>
  )
}

export function Escolha({ ativo, onClick, children }: { ativo?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={ativo}
      className={`cursor-pointer rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
        ativo ? 'border-destaque bg-destaque text-sobre-destaque' : 'border-borda bg-superficie text-texto hover:border-destaque'
      }`}
    >
      {children}
    </button>
  )
}

// número para dentro de uma fórmula KaTeX, com vírgula decimal: 5.25 → 5{,}25
export function nt(v: number, casas = 4) {
  const r = Number(v.toFixed(casas))
  return String(r).replace('.', '{,}')
}

// número para texto comum, com vírgula decimal
export function nf(v: number, casas = 4) {
  return v.toLocaleString('pt-BR', { maximumFractionDigits: casas })
}
