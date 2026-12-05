import { useState } from 'react'
import { Md } from '../../../components/Licao.tsx'
import { Etiqueta } from '../../../components/visualizacao/Visualizador.tsx'
import { Deslizante, Escolha, Painel, nt } from './comum.tsx'

const PRESETS = [
  { nome: 'Exclusivos', a: 30, b: 40, ab: 0 },
  { nome: 'Independentes', a: 50, b: 30, ab: 15 },
  { nome: 'Questão 35 da lista', a: 60, b: 40, ab: 20 },
  { nome: 'Complementares', a: 70, b: 30, ab: 0 },
]

const limitar = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))

export default function VisEventos() {
  const [a, setA] = useState(50)
  const [b, setB] = useState(30)
  const [ab, setAb] = useState(15)

  // a interseção precisa caber: entre max(0, a + b − 100) e min(a, b)
  const minAb = Math.max(0, a + b - 100)
  const maxAb = Math.min(a, b)
  const ajustar = (na: number, nb: number, nab: number) => {
    setA(na)
    setB(nb)
    setAb(limitar(nab, Math.max(0, na + nb - 100), Math.min(na, nb)))
  }

  const uniao = a + b - ab
  const exclusivos = ab === 0
  const independentes = Math.abs(ab - (a * b) / 100) < 0.5
  const complementares = exclusivos && a + b === 100

  // 100 pessoas: primeiro as dos dois grupos, depois só A, depois só B, e o resto
  const tipo = (i: number) => (i < ab ? 'ambos' : i < a ? 'A' : i < a + b - ab ? 'B' : 'nenhum')
  const cor = {
    ambos: 'bg-destaque',
    A: 'bg-sky-400 escuro:bg-sky-500',
    B: 'bg-amber-400 escuro:bg-amber-500',
    nenhum: 'bg-borda/60',
  }

  return (
    <Painel
      titulo="Exclusivos, independentes ou nenhum dos dois?"
      descricao="Cada quadradinho é 1% da população. Ajuste P(A), P(B) e a parte em comum, e veja quais regras valem."
      controles={
        <>
          <Deslizante rotulo="P(A)" valor={a} min={0} max={100} onChange={(v) => ajustar(v, b, ab)} mostrar={`${a}%`} />
          <Deslizante rotulo="P(B)" valor={b} min={0} max={100} onChange={(v) => ajustar(a, v, ab)} mostrar={`${b}%`} />
          <Deslizante rotulo="P(A e B)" valor={ab} min={minAb} max={maxAb} onChange={(v) => ajustar(a, b, v)} mostrar={`${ab}%`} />
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <Escolha key={p.nome} ativo={a === p.a && b === p.b && ab === p.ab} onClick={() => ajustar(p.a, p.b, p.ab)}>
                {p.nome}
              </Escolha>
            ))}
          </div>
        </>
      }
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        <div className="shrink-0 self-center">
          <div className="grid grid-cols-10 gap-0.5" aria-hidden>
            {Array.from({ length: 100 }, (_, i) => (
              <span key={i} className={`h-5 w-5 rounded-sm transition-colors duration-300 ${cor[tipo(i)]}`} />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-suave">
            <span className="flex items-center gap-1">
              <span className={`h-3 w-3 rounded-sm ${cor.ambos}`} /> A e B
            </span>
            <span className="flex items-center gap-1">
              <span className={`h-3 w-3 rounded-sm ${cor.A}`} /> só A
            </span>
            <span className="flex items-center gap-1">
              <span className={`h-3 w-3 rounded-sm ${cor.B}`} /> só B
            </span>
            <span className="flex items-center gap-1">
              <span className={`h-3 w-3 rounded-sm ${cor.nenhum}`} /> nenhum
            </span>
          </div>
        </div>

        <div className="flex-1 space-y-3 text-texto">
          <div className="flex flex-wrap gap-2">
            <Etiqueta texto={exclusivos ? 'mutuamente exclusivos' : 'não exclusivos'} cor={exclusivos ? 'verde' : 'cinza'} />
            <Etiqueta texto={independentes ? 'independentes' : 'dependentes'} cor={independentes ? 'verde' : 'cinza'} />
            {complementares && <Etiqueta texto="complementares" cor="azul" />}
          </div>
          <Md texto={String.raw`$$P(A \text{ ou } B) = ${nt(a / 100)} + ${nt(b / 100)} - ${nt(ab / 100)} = ${nt(uniao / 100)}$$`} />
          <Md
            texto={String.raw`**Independência:** $P(A) \times P(B) = ${nt(a / 100)} \times ${nt(b / 100)} = ${nt((a * b) / 10000)}$ ${independentes ? '$=$' : '$\\neq$'} $P(A \text{ e } B) = ${nt(ab / 100)}$.`}
          />
          {b > 0 && (
            <Md
              texto={String.raw`**Condicional:** $P(A \mid B) = \frac{${nt(ab / 100)}}{${nt(b / 100)}} = ${nt(ab / b)}$, contra $P(A) = ${nt(a / 100)}$. ${
                independentes ? 'Saber de B não muda a chance de A.' : ab / b > a / 100 ? 'Saber de B aumenta a chance de A.' : 'Saber de B diminui a chance de A.'
              }`}
            />
          )}
          {exclusivos && a > 0 && b > 0 && (
            <p className="rounded-lg bg-fundo px-3 py-2 text-sm text-suave">
              Exclusivos e com probabilidades positivas: nunca são independentes. Se B aconteceu, A ficou impossível.
            </p>
          )}
        </div>
      </div>
    </Painel>
  )
}
