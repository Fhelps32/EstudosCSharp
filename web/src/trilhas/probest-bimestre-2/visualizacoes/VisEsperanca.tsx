import { useState } from 'react'
import { Md } from '../../../components/Licao.tsx'
import { Escolha, Painel, nf, nt } from './comum.tsx'

const XS = [0, 1, 2, 3, 4]
const PRESETS = [
  { nome: 'Chamados (exercício)', p: [0.1, 0.3, 0.4, 0.2, 0] },
  { nome: '4 moedas', p: [1 / 16, 4 / 16, 6 / 16, 4 / 16, 1 / 16] },
  { nome: 'Concentrada', p: [0, 0, 1, 0, 0] },
  { nome: 'Nas pontas', p: [0.5, 0, 0, 0, 0.5] },
]

const arred = (v: number) => Math.round(v * 10000) / 10000

export default function VisEsperanca() {
  const [p, setP] = useState(PRESETS[0].p)
  const soma = arred(p.reduce((s, v) => s + v, 0))
  const valida = Math.abs(soma - 1) < 0.0001
  const mu = XS.reduce((s, x, i) => s + x * p[i], 0)
  const ex2 = XS.reduce((s, x, i) => s + x * x * p[i], 0)
  const s2 = Math.max(0, ex2 - mu * mu)
  const sigma = Math.sqrt(s2)

  const mudar = (i: number, d: number) => setP((atual) => atual.map((v, j) => (j === i ? arred(Math.max(0, Math.min(1, v + d))) : v)))

  return (
    <Painel
      titulo="A média como ponto de equilíbrio"
      descricao="Ajuste as probabilidades de cada valor. μ é onde a barra se equilibraria; a faixa mostra μ ± σ. Só há distribuição quando a soma é 1."
      controles={PRESETS.map((pr) => (
        <Escolha key={pr.nome} ativo={pr.p.every((v, i) => Math.abs(v - p[i]) < 1e-9)} onClick={() => setP(pr.p)}>
          {pr.nome}
        </Escolha>
      ))}
    >
      <div className="relative">
        {/* faixa μ ± σ e marcador de μ, na escala de 0 a 4 */}
        {valida && (
          <>
            <div
              className="absolute top-0 bottom-8 rounded-md bg-destaque-claro transition-all duration-300"
              style={{ left: `${Math.max(0, ((mu - sigma + 0.5) / 5) * 100)}%`, width: `${Math.min(100, ((2 * sigma) / 5) * 100)}%` }}
            />
            <div className="absolute top-0 bottom-8 w-0.5 bg-destaque transition-all duration-300" style={{ left: `${((mu + 0.5) / 5) * 100}%` }} />
          </>
        )}
        <div className="relative flex h-48 items-end">
          {XS.map((x, i) => (
            <div key={x} className="flex flex-1 flex-col items-center justify-end px-3">
              <span className="mb-1 font-mono text-xs text-suave">{nf(p[i], 4)}</span>
              <div className="w-full rounded-t-md bg-texto/70 transition-all duration-300" style={{ height: `${p[i] * 150}px` }} />
            </div>
          ))}
        </div>
        <div className="relative flex h-8 items-center">
          {XS.map((x, i) => (
            <div key={x} className="flex flex-1 items-center justify-center gap-1">
              <button onClick={() => mudar(i, -0.05)} className="h-6 w-6 cursor-pointer rounded border border-borda text-sm text-texto hover:border-destaque" aria-label={`Diminuir P(${x})`}>
                −
              </button>
              <span className="w-4 text-center font-mono text-sm font-bold text-texto">{x}</span>
              <button onClick={() => mudar(i, 0.05)} className="h-6 w-6 cursor-pointer rounded border border-borda text-sm text-texto hover:border-destaque" aria-label={`Aumentar P(${x})`}>
                +
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 space-y-2 rounded-xl bg-fundo px-4 py-3 text-texto">
        <Md texto={String.raw`$\sum P(x) = ${nt(soma)}$ ${valida ? '— é uma distribuição.' : '— **não** é uma distribuição: a soma precisa ser 1. Ajuste as barras.'}`} />
        {valida && (
          <>
            <Md texto={String.raw`$$\mu = \sum x \cdot P(x) = ${XS.map((x, i) => `${x} \\cdot ${nt(p[i])}`).join(' + ')} = ${nt(mu)}$$`} />
            <Md texto={String.raw`$$\sigma^2 = \sum x^2 P(x) - \mu^2 = ${nt(ex2)} - ${nt(mu)}^2 = ${nt(s2)} \qquad \sigma = ${nt(sigma, 3)}$$`} />
          </>
        )}
      </div>
    </Painel>
  )
}
