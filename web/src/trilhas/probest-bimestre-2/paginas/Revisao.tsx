import Licao, { slug, titulosDaLicao } from '../../../components/Licao.tsx'
import { SeloPrioridade } from '../../../components/Dia.tsx'
import Secao from '../../../components/Secao.tsx'
import { idLicao, pctDia } from '../../../status.ts'
import type { PropsPagina } from '../../../tipos.ts'
import texto from './revisao.md?raw'

const titulos = titulosDaLicao(texto)

export default function Revisao({ trilha, progresso, irPara, irParaPagina }: PropsPagina) {
  return (
    <div className="entrada space-y-16">
      <header className="space-y-4">
        <p className="font-display text-xl font-medium text-destaque">Revisão final</p>
        <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-texto sm:text-6xl">Tudo numa página</h1>
        <p className="text-lg leading-relaxed text-texto/85">
          O mapa do bimestre, o formulário comentado, o guia de "qual método usar" e os erros que mais tiram ponto. Leia na véspera e
          deixe para o fim o{' '}
          <button onClick={() => irParaPagina('simulado')} className="cursor-pointer font-medium text-destaque hover:underline">
            simulado
          </button>
          .
        </p>
      </header>

      <Secao titulo="Mapa do bimestre" subtitulo="Cada tópico com a ideia central em uma linha. Clique para voltar à lição.">
        <ol className="grid gap-3 sm:grid-cols-2">
          {trilha.dias.map((d) => {
            const lida = progresso[idLicao(d)] === 'Concluido'
            return (
              <li key={d.numero}>
                <button
                  onClick={() => irPara(d.numero, 'licao')}
                  className="flex h-full w-full cursor-pointer flex-col gap-2 rounded-2xl border border-borda bg-superficie p-4 text-left shadow-sm transition-colors hover:border-destaque"
                >
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm text-destaque">
                      {trilha.textos.unidade} {d.numero}
                    </span>
                    {d.prioridade && <SeloPrioridade prioridade={d.prioridade} />}
                    <span className="ml-auto font-mono text-xs text-suave">{lida ? `${Math.round(pctDia(d, progresso, trilha.foco))}%` : 'lição não lida'}</span>
                  </span>
                  <span className="font-display text-lg leading-snug font-bold text-texto">{d.titulo}</span>
                  <span className="text-sm leading-snug text-suave">{d.resumo}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </Secao>

      <Secao titulo="Revisão comentada" subtitulo="Prioridades, formulário com condições de uso, guia de métodos, erros comuns e avisos sobre o material.">
        <nav aria-label="Nesta página" className="rounded-2xl border border-borda bg-superficie p-5 shadow-sm">
          <p className="text-sm font-semibold text-texto">Nesta página</p>
          <ol className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {titulos.map((t, i) => (
              <li key={t}>
                <button
                  onClick={() => document.getElementById(slug(t))?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="flex cursor-pointer gap-2 text-left text-[0.95rem] leading-snug text-suave hover:text-destaque"
                >
                  <span className="font-mono text-xs leading-6 text-destaque">{String(i + 1).padStart(2, '0')}</span>
                  {t}
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <Licao texto={texto} />
      </Secao>
    </div>
  )
}
