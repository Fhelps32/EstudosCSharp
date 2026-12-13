import { useEffect, useState } from 'react'
import { corrigir, type Veredito } from '../../../components/Exercicio.tsx'
import { Md } from '../../../components/Licao.tsx'
import Secao from '../../../components/Secao.tsx'
import { statusDe } from '../../../status.ts'
import type { PropsPagina, Resposta } from '../../../tipos.ts'
import { questoes, type QuestaoSimulado } from './simulado-dados.ts'

const ID_PROGRESSO = 'simulado'

interface Salvo {
  respostas: Record<string, string>
  entregue: boolean
}

function ler(chave: string): Salvo {
  try {
    const s = JSON.parse(localStorage.getItem(chave) ?? '')
    if (s && typeof s.respostas === 'object') return { respostas: s.respostas, entregue: !!s.entregue }
  } catch {
    // nada salvo ainda
  }
  return { respostas: {}, entregue: false }
}

const gabarito = (r: Resposta) => (r.tipo === 'opcao' ? r.opcoes[r.correta] : r.exibir)

function Campo({ q, numero, valor, onChange, travado }: { q: QuestaoSimulado; numero: number; valor: string; onChange: (v: string) => void; travado: boolean }) {
  const r = q.resposta
  if (r.tipo === 'opcao')
    return (
      <div className="grid gap-2">
        {r.opcoes.map((o, j) => (
          <label
            key={o}
            className={`flex items-start gap-3 rounded-xl border px-4 py-2.5 leading-snug text-texto transition-colors ${
              valor === String(j) ? 'border-destaque bg-destaque-claro' : 'border-borda'
            } ${travado ? '' : 'cursor-pointer hover:border-destaque/60'}`}
          >
            <input type="radio" name={q.id} disabled={travado} checked={valor === String(j)} onChange={() => onChange(String(j))} className="mt-1 accent-destaque" />
            <span className="min-w-0">
              <Md linha texto={o} />
            </span>
          </label>
        ))}
      </div>
    )
  return (
    <input
      type="text"
      inputMode="decimal"
      value={valor}
      disabled={travado}
      onChange={(e) => onChange(e.target.value)}
      placeholder={r.formato ?? 'número'}
      aria-label={`Resposta da questão ${numero}`}
      className="w-full max-w-xs rounded-xl border border-borda bg-fundo px-4 py-2.5 font-mono text-texto outline-none focus:border-destaque disabled:opacity-80"
    />
  )
}

export default function Simulado({ trilha, progresso, onAlterar, irPara }: PropsPagina) {
  const chave = `simulado-${trilha.id}`
  const [salvo, setSalvo] = useState<Salvo>(() => ler(chave))
  const { respostas, entregue } = salvo

  useEffect(() => {
    localStorage.setItem(chave, JSON.stringify(salvo))
  }, [chave, salvo])

  const responder = (id: string, v: string) => {
    setSalvo((s) => ({ ...s, respostas: { ...s.respostas, [id]: v } }))
    if (statusDe(progresso, ID_PROGRESSO) === 'NaoComecei') onAlterar(ID_PROGRESSO, 'Fazendo')
  }

  const vereditos: Record<string, Veredito> = Object.fromEntries(questoes.map((q) => [q.id, corrigir(q.resposta, respostas[q.id], { rotulo: q.enunciado, metodo: q.metodo })]))
  const respondidas = questoes.filter((q) => (respostas[q.id] ?? '').trim() !== '').length
  const acertos = questoes.filter((q) => vereditos[q.id].tipo === 'certo').length

  const entregar = () => {
    setSalvo((s) => ({ ...s, entregue: true }))
    onAlterar(ID_PROGRESSO, 'Concluido')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const refazer = () => {
    setSalvo({ respostas: {}, entregue: false })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // desempenho por tópico, para saber o que revisar
  const porTopico = trilha.dias
    .map((d) => {
      const qs = questoes.filter((q) => q.topico === d.numero)
      return { dia: d, total: qs.length, certas: qs.filter((q) => vereditos[q.id].tipo === 'certo').length }
    })
    .filter((x) => x.total > 0)

  const identificacao = questoes.filter((q) => q.tipo === 'identificacao')
  const acertosIdentificacao = identificacao.filter((q) => vereditos[q.id].tipo === 'certo').length

  return (
    <div className="entrada space-y-16">
      <header className="space-y-4">
        <p className="font-display text-xl font-medium text-destaque">Treino final</p>
        <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-texto sm:text-6xl">Simulado</h1>
        <p className="text-lg leading-relaxed text-texto/85">
          {questoes.length} questões misturando todos os tópicos, sem dizer de qual assunto cada uma é: reconhecer o método faz parte da prova.
          Reserve 1h30, use só o formulário e papel, e entregue no fim. A correção comentada aparece depois da entrega. As respostas ficam
          salvas neste navegador.
        </p>
      </header>

      {entregue && (
        <Secao titulo="Resultado" subtitulo="Comece a revisão pelos tópicos com menos acertos.">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-borda bg-superficie p-5 shadow-sm">
              <p className="font-display text-4xl font-bold text-texto">
                {acertos}/{questoes.length}
              </p>
              <p className="mt-1 text-sm text-suave">acertos ({Math.round((acertos / questoes.length) * 100)}%)</p>
            </div>
            <div className="rounded-2xl border border-borda bg-superficie p-5 shadow-sm">
              <p className="font-display text-4xl font-bold text-texto">
                {acertosIdentificacao}/{identificacao.length}
              </p>
              <p className="mt-1 text-sm text-suave">questões de identificar o método</p>
            </div>
            <div className="rounded-2xl border border-borda bg-superficie p-5 shadow-sm">
              <p className="font-display text-4xl font-bold text-texto">{questoes.length - respondidas}</p>
              <p className="mt-1 text-sm text-suave">em branco</p>
            </div>
          </div>
          <ul className="divide-y divide-borda overflow-hidden rounded-2xl border border-borda bg-superficie shadow-sm">
            {porTopico.map(({ dia, total, certas }) => (
              <li key={dia.numero}>
                <button
                  onClick={() => irPara(dia.numero, 'licao')}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-3 text-left transition-colors hover:bg-fundo"
                >
                  <span className="min-w-0 text-texto">
                    <span className="font-mono text-sm text-destaque">
                      {trilha.textos.unidade} {dia.numero}
                    </span>{' '}
                    {dia.titulo}
                  </span>
                  <span className={`shrink-0 font-mono text-sm ${certas === total ? 'text-emerald-700 escuro:text-emerald-300' : 'font-bold text-rose-600 escuro:text-rose-300'}`}>
                    {certas}/{total}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Secao>
      )}

      <Secao titulo={entregue ? 'Gabarito comentado' : 'Questões'} subtitulo={entregue ? 'Sua resposta, a resposta certa, o método e o comentário de cada questão.' : `${respondidas} de ${questoes.length} respondidas.`}>
        <ol className="space-y-6">
          {questoes.map((q, i) => {
            const v = vereditos[q.id]
            const certo = v.tipo === 'certo'
            return (
              <li
                key={q.id}
                id={`q-${q.id}`}
                className={`rounded-2xl border bg-superficie p-5 shadow-sm sm:p-6 ${
                  entregue ? (certo ? 'border-emerald-500/70' : 'border-rose-500/70') : 'border-borda'
                }`}
              >
                <div className="flex gap-3 text-lg leading-snug font-medium text-texto">
                  <span className="font-mono text-base text-destaque">{String(i + 1).padStart(2, '0')}</span>
                  <div className="min-w-0 flex-1 space-y-4">
                    <Md texto={q.enunciado} />
                    <Campo q={q} numero={i + 1} valor={respostas[q.id] ?? ''} onChange={(val) => responder(q.id, val)} travado={entregue} />
                  </div>
                </div>

                {entregue && (
                  <div className="mt-5 space-y-3 border-t border-borda pt-4 text-texto">
                    <p className="flex flex-wrap items-center gap-2 text-sm">
                      <span
                        className={`rounded-md px-2 py-0.5 font-semibold ${
                          certo ? 'bg-emerald-500/15 text-emerald-700 escuro:text-emerald-300' : 'bg-rose-500/15 text-rose-700 escuro:text-rose-300'
                        }`}
                      >
                        {certo ? 'Certo' : v.tipo === 'vazio' ? 'Em branco' : v.tipo === 'invalido' ? 'Não entendi o número' : 'Errado'}
                      </span>
                      <span className="rounded-md bg-destaque-claro px-2 py-0.5 font-medium text-destaque">{q.metodo}</span>
                      <button onClick={() => irPara(q.topico, 'licao')} className="cursor-pointer text-suave hover:text-destaque hover:underline">
                        {trilha.textos.unidade} {q.topico}
                      </button>
                    </p>
                    {!certo && (
                      <div className="text-[0.95rem]">
                        <span className="font-semibold">Resposta: </span>
                        <Md linha texto={gabarito(q.resposta)} />
                      </div>
                    )}
                    {v.tipo === 'certo' && v.aviso && <p className="text-sm text-amber-700 escuro:text-amber-300">{v.aviso}</p>}
                    {v.tipo === 'errado' && (v.armadilha || v.porQueNao) && (
                      <div className="rounded-xl border-l-4 border-rose-500 bg-rose-500/10 px-4 py-2.5 text-[0.95rem]">
                        <span className="font-semibold">O que aconteceu: </span>
                        <Md linha texto={v.armadilha?.explicacao ?? v.porQueNao ?? ''} />
                      </div>
                    )}
                    {v.tipo === 'errado' && !v.armadilha && !v.porQueNao && (
                      <div className="rounded-xl border-l-4 border-rose-500 bg-rose-500/10 px-4 py-2.5 text-[0.95rem]">
                        <span className="font-semibold">Onde pode estar o erro: </span>
                        {v.palpites && v.palpites.length > 0 ? (
                          <ul className="mt-1 list-disc space-y-1 pl-5">
                            {v.palpites.map((p) => (
                              <li key={p}>
                                <Md linha texto={p} />
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <span>não é um erro típico; compare a sua conta com o comentário abaixo, etapa por etapa.</span>
                        )}
                      </div>
                    )}
                    <div className="text-[0.95rem] leading-relaxed">
                      <Md texto={q.comentario} />
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ol>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-destaque-claro px-5 py-4">
          <span className="text-texto">
            {entregue
              ? `Você acertou ${acertos} de ${questoes.length}.`
              : respondidas < questoes.length
                ? `Faltam ${questoes.length - respondidas} questões. Você pode entregar mesmo assim.`
                : 'Tudo respondido. Confira e entregue.'}
          </span>
          {entregue ? (
            <button onClick={refazer} className="cursor-pointer rounded-lg border border-destaque px-4 py-2 text-sm font-semibold text-destaque hover:bg-destaque hover:text-sobre-destaque">
              Refazer o simulado
            </button>
          ) : (
            <button
              onClick={entregar}
              disabled={respondidas === 0}
              className="cursor-pointer rounded-lg bg-destaque px-4 py-2 text-sm font-semibold text-sobre-destaque hover:bg-destaque-forte disabled:cursor-not-allowed disabled:opacity-40"
            >
              Entregar e ver a correção
            </button>
          )}
        </div>
      </Secao>
    </div>
  )
}
