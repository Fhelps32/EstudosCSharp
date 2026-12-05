import { useState } from 'react'
import { Md } from '../../../components/Licao.tsx'
import { Deslizante, Escolha, Painel } from './comum.tsx'

const LETRAS = ['R', 'O', 'M', 'A']

function arranjos(p: number, resto = LETRAS): string[] {
  if (p === 0) return ['']
  return resto.flatMap((l) => arranjos(p - 1, resto.filter((x) => x !== l)).map((s) => l + s))
}

const fat = (n: number): number => (n <= 1 ? 1 : n * fat(n - 1))
// grupo = as mesmas letras em qualquer ordem; ordena pela posição em ROMA
const grupo = (s: string) => [...s].sort((a, b) => LETRAS.indexOf(a) - LETRAS.indexOf(b)).join('')

export default function VisOrdem() {
  const [p, setP] = useState(2)
  const [ordem, setOrdem] = useState(true)
  const todos = arranjos(p)
  const grupos = [...new Set(todos.map(grupo))]
  const A = todos.length
  const C = grupos.length

  return (
    <Painel
      titulo="A ordem importa?"
      descricao="Escolha quantas letras de ROMA usar e ligue ou desligue a ordem. Com ordem, cada sequência conta; sem ordem, só o grupo de letras."
      controles={
        <>
          <Deslizante rotulo="p (letras)" valor={p} min={1} max={4} onChange={setP} />
          <div className="flex gap-2">
            <Escolha ativo={ordem} onClick={() => setOrdem(true)}>
              Ordem importa (arranjo)
            </Escolha>
            <Escolha ativo={!ordem} onClick={() => setOrdem(false)}>
              Não importa (combinação)
            </Escolha>
          </div>
        </>
      }
    >
      <div className="flex flex-wrap gap-3">
        {grupos.map((g) => {
          const membros = todos.filter((s) => grupo(s) === g)
          return (
            <div key={g} className={`rounded-xl border p-2 transition-colors ${ordem ? 'border-borda' : 'border-destaque bg-destaque-claro'}`}>
              {ordem ? (
                <div className="flex flex-wrap gap-1.5">
                  {membros.map((s) => (
                    <span key={s} className="rounded-md bg-destaque px-2 py-1 font-mono text-sm font-bold text-sobre-destaque">
                      {s}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-destaque px-2 py-1 font-mono text-sm font-bold text-sobre-destaque">{'{' + [...g].join(', ') + '}'}</span>
                  {membros.length > 1 && <span className="font-mono text-xs text-suave">= {membros.join(' = ')}</span>}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-5 space-y-2 rounded-xl bg-fundo px-4 py-3 text-texto">
        {ordem ? (
          <Md texto={String.raw`$$A_{4,${p}} = \frac{4!}{(4-${p})!} = \frac{${fat(4)}}{${fat(4 - p)}} = ${A}$$`} />
        ) : (
          <Md texto={String.raw`$$C_{4,${p}} = \frac{4!}{${p}!\,(4-${p})!} = \frac{${fat(4)}}{${fat(p)} \cdot ${fat(4 - p)}} = ${C}$$`} />
        )}
        <Md
          texto={String.raw`Cada grupo de ${p} letras aparece em $${p}! = ${fat(p)}$ ordens. Por isso $A_{4,${p}} = C_{4,${p}} \times ${p}!$: $${A} = ${C} \times ${fat(p)}$.${p === 4 ? ' Com as 4 letras, o arranjo é a permutação: $4! = 24$.' : ''}`}
        />
      </div>
    </Painel>
  )
}
