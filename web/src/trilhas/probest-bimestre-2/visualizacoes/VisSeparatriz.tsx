import { useState } from 'react'
import { Md } from '../../../components/Licao.tsx'
import { Deslizante, Escolha, Painel, nt } from './comum.tsx'

// Alturas da lição do Tópico 1: 6 classes de amplitude 4, n = 40
const LIM = [150, 154, 158, 162, 166, 170, 174]
const F = [4, 9, 11, 8, 5, 3]
const N = 40
const H = 4
const FAC = F.reduce<number[]>((acc, f) => [...acc, (acc.at(-1) ?? 0) + f], [])

const ATALHOS = [
  { nome: 'P10', k: 10 },
  { nome: 'Q1', k: 25 },
  { nome: 'Md', k: 50 },
  { nome: 'Q3', k: 75 },
  { nome: 'D9', k: 90 },
]

export default function VisSeparatriz() {
  const [k, setK] = useState(50)
  const pos = (k * N) / 100
  const i = FAC.findIndex((fa) => fa >= pos)
  const fant = i > 0 ? FAC[i - 1] : 0
  const valor = LIM[i] + ((pos - fant) * H) / F[i]
  const maior = Math.max(...F)
  const nome = ATALHOS.find((a) => a.k === k)?.nome ?? `P${k}`

  return (
    <Painel
      titulo="Onde fica cada separatriz"
      descricao="Escolha a porcentagem. A posição k·Σf/100 aponta a classe pela frequência acumulada (Fac), e a fórmula interpola dentro dela."
      controles={
        <>
          <Deslizante rotulo="k (%)" valor={k} min={1} max={99} onChange={setK} mostrar={`${k}%`} />
          <div className="flex flex-wrap gap-2">
            {ATALHOS.map((a) => (
              <Escolha key={a.nome} ativo={a.k === k} onClick={() => setK(a.k)}>
                {a.nome}
              </Escolha>
            ))}
          </div>
        </>
      }
    >
      {/* histograma */}
      <div className="flex h-44 items-end gap-1.5" aria-hidden>
        {F.map((f, j) => (
          <div key={j} className="flex flex-1 flex-col items-center justify-end">
            <span className="mb-1 font-mono text-xs text-suave">{f}</span>
            <div
              className={`relative w-full rounded-t-md transition-colors duration-300 ${j === i ? 'bg-destaque' : 'bg-borda'}`}
              style={{ height: `${(f / maior) * 130}px` }}
            >
              {j === i && (
                <span
                  className="absolute inset-y-0 w-0.5 bg-texto"
                  style={{ left: `${((valor - LIM[i]) / H) * 100}%` }}
                  title={`${nome} ≈ ${valor.toFixed(2)}`}
                />
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-1 flex gap-1.5 text-center font-mono text-[0.7rem] text-suave">
        {F.map((_, j) => (
          <span key={j} className="flex-1">
            {LIM[j]}⊢{LIM[j + 1]}
          </span>
        ))}
      </div>

      {/* tabela de frequências acumuladas */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-center font-mono text-sm">
          <tbody>
            <tr>
              <th className="pr-2 text-left font-medium text-suave">fᵢ</th>
              {F.map((f, j) => (
                <td key={j} className={j === i ? 'font-bold text-destaque' : 'text-texto'}>
                  {f}
                </td>
              ))}
            </tr>
            <tr>
              <th className="pr-2 text-left font-medium text-suave">Fac</th>
              {FAC.map((fa, j) => (
                <td key={j} className={j === i ? 'font-bold text-destaque' : j === i - 1 ? 'text-texto underline' : 'text-suave'}>
                  {fa}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-5 space-y-2 rounded-xl bg-fundo px-4 py-3 text-texto">
        <Md
          texto={String.raw`**Posição:** $\frac{${k} \cdot ${N}}{100} = ${nt(pos)}$. A primeira Fac que alcança ${nt(pos)} é **${FAC[i]}**: a classe é **${LIM[i]} ⊢ ${LIM[i + 1]}**. A Fac anterior é ${fant}.`}
        />
        <Md
          texto={String.raw`$$${nome} = l^* + \frac{\left(\frac{${k} \cdot \sum f}{100} - F_{ant}\right) \cdot h^*}{f^*} = ${LIM[i]} + \frac{(${nt(pos)} - ${fant}) \cdot ${H}}{${F[i]}} \approx ${nt(valor, 3)}$$`}
        />
        <p className="text-sm text-suave">
          {k}% das 40 alturas ficam abaixo de {valor.toFixed(2).replace('.', ',')} cm.
        </p>
      </div>
    </Painel>
  )
}
