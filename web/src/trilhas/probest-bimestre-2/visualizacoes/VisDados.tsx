import { useState } from 'react'
import { Md } from '../../../components/Licao.tsx'
import { Escolha, Painel } from './comum.tsx'

const PRIMOS = new Set([2, 3, 5, 7, 11])

// Eventos das questões 1 e 2 dos Exercícios de Probabilidades e da lição
const EVENTOS: { nome: string; teste: (a: number, b: number) => boolean }[] = [
  { nome: 'Soma 7', teste: (a, b) => a + b === 7 },
  { nome: 'Soma 5', teste: (a, b) => a + b === 5 },
  { nome: 'Dois iguais', teste: (a, b) => a === b },
  { nome: 'Soma maior que 10', teste: (a, b) => a + b > 10 },
  { nome: 'Soma prima', teste: (a, b) => PRIMOS.has(a + b) },
  { nome: 'Dois pares', teste: (a, b) => a % 2 === 0 && b % 2 === 0 },
  { nome: 'Dois menores que 3', teste: (a, b) => a < 3 && b < 3 },
  { nome: 'Dois ≥ 3', teste: (a, b) => a >= 3 && b >= 3 },
]

const mdc = (a: number, b: number): number => (b === 0 ? a : mdc(b, a % b))
const FACES = [1, 2, 3, 4, 5, 6]

export default function VisDados() {
  const [ev, setEv] = useState(0)
  const evento = EVENTOS[ev]
  const favoraveis = FACES.flatMap((a) => FACES.filter((b) => evento.teste(a, b)).map((b) => [a, b]))
  const n = favoraveis.length
  const d = mdc(n, 36) || 1

  return (
    <Painel
      titulo="O espaço amostral de dois dados"
      descricao="Os 36 pares (1º dado, 2º dado) são igualmente prováveis. Escolha um evento e conte as casas acesas."
      controles={EVENTOS.map((e, i) => (
        <Escolha key={e.nome} ativo={i === ev} onClick={() => setEv(i)}>
          {e.nome}
        </Escolha>
      ))}
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        <div className="grid shrink-0 grid-cols-[auto_repeat(6,2.6rem)] gap-1 self-center font-mono text-sm">
          <span />
          {FACES.map((b) => (
            <span key={b} className="text-center text-xs text-suave">
              {b}
            </span>
          ))}
          {FACES.map((a) => (
            <div key={a} className="contents">
              <span className="self-center pr-1 text-xs text-suave">{a}</span>
              {FACES.map((b) => {
                const aceso = evento.teste(a, b)
                return (
                  <span
                    key={b}
                    title={`(${a}, ${b}) soma ${a + b}`}
                    className={`flex h-10 items-center justify-center rounded-md transition-colors duration-300 ${
                      aceso ? 'bg-destaque font-bold text-sobre-destaque' : 'bg-fundo text-suave'
                    }`}
                  >
                    {a + b}
                  </span>
                )
              })}
            </div>
          ))}
        </div>
        <div className="flex-1 space-y-3 text-texto">
          <p className="text-sm text-suave">Linhas: 1º dado. Colunas: 2º dado. Cada casa mostra a soma.</p>
          <Md
            texto={String.raw`**A = ${evento.nome.toLowerCase()}**, com ${n} casos favoráveis.

$$P(A) = \frac{n(A)}{n(S)} = \frac{${n}}{36}${d > 1 ? String.raw` = \frac{${n / d}}{${36 / d}}` : ''} \approx ${(n / 36).toFixed(4).replace('.', '{,}')}$$`}
          />
          <p className="text-sm">
            <span className="font-medium">Favoráveis:</span>{' '}
            <span className="font-mono text-suave">{favoraveis.map(([a, b]) => `(${a},${b})`).join(' ')}</span>
          </p>
          <p className="text-sm text-suave">
            (3, 4) e (4, 3) são casas diferentes: os dados são distinguíveis. Contar "soma 7" como 3 casos ({'{'}1,6{'}'}, {'{'}2,5{'}'}, {'{'}3,4{'}'}) é o erro clássico.
          </p>
        </div>
      </div>
    </Painel>
  )
}
