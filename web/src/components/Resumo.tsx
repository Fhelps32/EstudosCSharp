import { ORDEM_STATUS, STATUS, atividadesDoDia, idLicao, itensDoDia, statusDe } from '../status.ts'
import type { Progresso, Trilha } from '../tipos.ts'
import Secao from './Secao.tsx'

// Resumo do progresso: o que foi lido e feito, unidade por unidade.
export default function Resumo({ trilha, progresso, irPara }: { trilha: Trilha; progresso: Progresso; irPara: (n: number, item?: string) => void }) {
  const todos = trilha.dias.flatMap((d) => itensDoDia(d, trilha.foco))
  const contagem = Object.fromEntries(ORDEM_STATUS.map((s) => [s, todos.filter((id) => statusDe(progresso, id) === s).length]))

  return (
    <div className="entrada space-y-16">
      <header className="space-y-4">
        <p className="font-display text-xl font-medium text-destaque">Revisão</p>
        <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-texto sm:text-6xl">{trilha.textos.resumo.titulo}</h1>
        <p className="text-lg leading-relaxed text-texto/85">{trilha.textos.resumo.subtitulo}</p>
      </header>

      <div className="grid grid-cols-3 gap-4">
        {ORDEM_STATUS.map((s) => (
          <div key={s} className="rounded-2xl border border-borda bg-superficie p-5 shadow-sm">
            <p className="font-display text-4xl font-bold text-texto">{contagem[s]}</p>
            <p className="mt-1 inline-flex items-center gap-2 text-sm text-suave">
              <span className={`h-2.5 w-2.5 rounded-full ${STATUS[s].ponto}`} />
              {STATUS[s].rotulo}
            </p>
          </div>
        ))}
      </div>

      {trilha.dias.map((d) => {
        const linhas = [
          { id: idLicao(d), titulo: 'Lição', alvo: 'licao' },
          ...atividadesDoDia(d).map((a) => ({ id: a.id, titulo: a.titulo, alvo: a.ancora })),
        ]
        return (
          <Secao key={d.numero} titulo={`${trilha.textos.unidade} ${d.numero}: ${d.titulo}`}>
            <ul className="divide-y divide-borda overflow-hidden rounded-2xl border border-borda bg-superficie shadow-sm">
              {linhas.map((l) => {
                const s = statusDe(progresso, l.id)
                return (
                  <li key={l.id}>
                    <button
                      onClick={() => irPara(d.numero, l.alvo)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-fundo"
                    >
                      <span className="min-w-0 font-medium text-texto">{l.titulo}</span>
                      <span className="inline-flex shrink-0 items-center gap-2 text-sm text-suave">
                        <span className={`h-2.5 w-2.5 rounded-full ${STATUS[s].ponto}`} />
                        {STATUS[s].rotulo}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </Secao>
        )
      })}
    </div>
  )
}
