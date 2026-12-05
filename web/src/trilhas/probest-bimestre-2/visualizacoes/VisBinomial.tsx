import { useState } from 'react'
import { Md } from '../../../components/Licao.tsx'
import { Deslizante, Escolha, Painel, nt } from './comum.tsx'

type Modo = 'igual' | 'pelomenos' | 'nomaximo'

const comb = (n: number, k: number) => {
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return Math.round(r)
}
const binom = (n: number, x: number, p: number) => comb(n, x) * p ** x * (1 - p) ** (n - x)

const PRESETS: { nome: string; n: number; p: number; x: number; modo: Modo }[] = [
  { nome: 'Alarmes: exatamente 3', n: 4, p: 0.8, x: 3, modo: 'igual' },
  { nome: 'Alarmes: pelo menos 3', n: 4, p: 0.8, x: 3, modo: 'pelomenos' },
  { nome: 'Canhotos', n: 15, p: 0.1, x: 3, modo: 'igual' },
  { nome: 'Projetos', n: 5, p: 0.3, x: 2, modo: 'igual' },
]

const SINAL: Record<Modo, string> = { igual: '=', pelomenos: '\\geq', nomaximo: '\\leq' }

export default function VisBinomial() {
  const [n, setN] = useState(4)
  const [p, setP] = useState(0.8)
  const [x, setX] = useState(3)
  const [modo, setModo] = useState<Modo>('igual')

  const xs = Array.from({ length: n + 1 }, (_, i) => i)
  const probs = xs.map((k) => binom(n, k, p))
  const maior = Math.max(...probs)
  const entra = (k: number) => (modo === 'igual' ? k === x : modo === 'pelomenos' ? k >= x : k <= x)
  const total = probs.reduce((s, v, k) => (entra(k) ? s + v : s), 0)
  const q = 1 - p
  const mu = n * p
  const sigma = Math.sqrt(n * p * q)

  const mudarN = (v: number) => {
    setN(v)
    setX((atual) => Math.min(atual, v))
  }

  // complementar mais curto para "pelo menos" e "no máximo"
  const termos = xs.filter(entra)
  const usarComplementar = modo !== 'igual' && termos.length > n + 1 - termos.length && termos.length < n + 1

  return (
    <Painel
      titulo="Distribuição binomial"
      descricao="Mude n e p e veja a forma da distribuição. As barras acesas são os valores somados; a linha marca a média μ = np."
      controles={
        <>
          <Deslizante rotulo="n" valor={n} min={1} max={20} onChange={mudarN} />
          <Deslizante rotulo="p" valor={p} min={0.05} max={0.95} passo={0.05} onChange={(v) => setP(Math.round(v * 100) / 100)} mostrar={p.toFixed(2).replace('.', ',')} />
          <Deslizante rotulo="x" valor={x} min={0} max={n} onChange={setX} />
          <div className="flex flex-wrap gap-2">
            <Escolha ativo={modo === 'igual'} onClick={() => setModo('igual')}>
              X = x
            </Escolha>
            <Escolha ativo={modo === 'pelomenos'} onClick={() => setModo('pelomenos')}>
              X ≥ x (pelo menos)
            </Escolha>
            <Escolha ativo={modo === 'nomaximo'} onClick={() => setModo('nomaximo')}>
              X ≤ x (no máximo)
            </Escolha>
          </div>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((pr) => (
              <Escolha
                key={pr.nome}
                ativo={pr.n === n && pr.p === p && pr.x === x && pr.modo === modo}
                onClick={() => {
                  setN(pr.n)
                  setP(pr.p)
                  setX(pr.x)
                  setModo(pr.modo)
                }}
              >
                {pr.nome}
              </Escolha>
            ))}
          </div>
        </>
      }
    >
      <div className="relative">
        <div className="absolute top-0 bottom-6 w-0.5 bg-destaque/70" style={{ left: `${((mu + 0.5) / (n + 1)) * 100}%` }} title={`μ = ${mu}`} />
        <div className="flex h-48 items-end gap-0.5">
          {probs.map((v, k) => (
            <div key={k} className="flex flex-1 flex-col items-center justify-end">
              {n <= 10 && <span className="mb-1 font-mono text-[0.65rem] text-suave">{v.toFixed(3).replace('.', ',')}</span>}
              <div
                className={`w-full rounded-t-sm transition-all duration-300 ${entra(k) ? 'bg-destaque' : 'bg-borda'}`}
                style={{ height: `${maior > 0 ? (v / maior) * 150 : 0}px` }}
                title={`P(X = ${k}) ≈ ${v.toFixed(4)}`}
              />
            </div>
          ))}
        </div>
        <div className="flex h-6 gap-0.5">
          {xs.map((k) => (
            <span key={k} className={`flex-1 text-center font-mono text-xs ${entra(k) ? 'font-bold text-destaque' : 'text-suave'}`}>
              {k}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 space-y-2 rounded-xl bg-fundo px-4 py-3 text-texto">
        <Md
          texto={String.raw`$$P(X = ${x}) = \frac{${n}!}{${n - x}!\,${x}!} \cdot ${nt(p, 2)}^{${x}} \cdot ${nt(q, 2)}^{${n - x}} = ${comb(n, x)} \cdot ${nt(p ** x, 6)} \cdot ${nt(q ** (n - x), 6)} \approx ${nt(binom(n, x, p), 4)}$$`}
        />
        {modo !== 'igual' && (
          <Md
            texto={String.raw`$$P(X ${SINAL[modo]} ${x}) \approx ${nt(total, 4)}$$

${
              usarComplementar
                ? `São ${termos.length} termos para somar; pelo complementar são só ${n + 1 - termos.length}: $1 - P(X ${modo === 'pelomenos' ? '\\leq' : '\\geq'} ${modo === 'pelomenos' ? x - 1 : x + 1})$.`
                : `Some os ${termos.length} termos acesos.`
            }`}
          />
        )}
        <Md texto={String.raw`$\mu = np = ${nt(mu, 2)}$; $\quad \sigma^2 = npq = ${nt(n * p * q, 4)}$; $\quad \sigma = \sqrt{npq} \approx ${nt(sigma, 3)}$`} />
      </div>
    </Painel>
  )
}
