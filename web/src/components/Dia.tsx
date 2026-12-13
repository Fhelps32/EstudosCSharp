import { Fragment, type ReactNode } from 'react'
import { contarConcluidos, idLicao, itensDoDia, requisitosPendentes, statusDe } from '../status.ts'
import type { Dia as TipoDia, Prioridade, Progresso, SecaoUnidade, Status, Trilha } from '../tipos.ts'
import Exercicio from './Exercicio.tsx'
import Licao, { slug, titulosDaLicao } from './Licao.tsx'
import Liquido from './Liquido.tsx'
import Quiz from './Quiz.tsx'
import Secao from './Secao.tsx'
import Tarefa from './Tarefa.tsx'

export function SeloConcluido() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/15 px-2.5 py-1 text-sm font-medium text-emerald-800 escuro:text-emerald-300">
      <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden>
        <path d="M7.6 13.2 4.4 10l-1.2 1.2 4.4 4.4 9.2-9.2-1.2-1.2z" />
      </svg>
      Concluído
    </span>
  )
}

export function Assunto({ nome }: { nome: string }) {
  return <span className="rounded-md border border-borda px-2 py-0.5 font-mono text-xs text-suave">{nome}</span>
}

const PRIORIDADES: Record<Prioridade, { rotulo: string; classe: string; texto: string }> = {
  fundamental: {
    rotulo: 'Fundamental',
    classe: 'bg-rose-500/15 text-rose-700 escuro:text-rose-300',
    texto: 'cai com certeza e sustenta os outros assuntos',
  },
  importante: {
    rotulo: 'Importante',
    classe: 'bg-amber-500/15 text-amber-800 escuro:text-amber-300',
    texto: 'aparece na lista e pode cair',
  },
  complementar: {
    rotulo: 'Complementar',
    classe: 'bg-sky-500/15 text-sky-700 escuro:text-sky-300',
    texto: 'apoio; estude depois dos fundamentais',
  },
}

export function SeloPrioridade({ prioridade }: { prioridade: Prioridade }) {
  const p = PRIORIDADES[prioridade]
  return (
    <span title={p.texto} className={`rounded-md px-2 py-0.5 text-xs font-semibold tracking-wide uppercase ${p.classe}`}>
      {p.rotulo}
    </span>
  )
}

// Textos padrão das seções (os da trilha de EF Core); cada trilha pode trocar em textos.secoes.
const SECOES_PADRAO: Record<SecaoUnidade, { titulo: string; subtitulo: string }> = {
  roteiro: { titulo: 'Roteiro do dia', subtitulo: 'Uma sugestão de como dividir as horas. Pausas curtas entre os blocos ajudam mais do que parecem.' },
  estudar: { titulo: 'O que estudar hoje', subtitulo: 'Os conceitos que você precisa dominar no fim do dia.' },
  visualizacao: {
    titulo: 'Veja funcionando',
    subtitulo: 'Avance passo a passo e acompanhe o que acontece por dentro. Se algo não fizer sentido agora, volte aqui depois da lição.',
  },
  licao: { titulo: 'A lição', subtitulo: 'Leia com calma, na ordem, com o editor aberto ao lado. Digite os exemplos em vez de copiar: os dedos também aprendem.' },
  quiz: { titulo: 'Teste rápido', subtitulo: 'Responda sem consultar. Errar aqui é bom: mostra o que vale reler antes de ir para o código.' },
  curso: {
    titulo: 'No curso e na documentação',
    subtitulo: 'Para quando quiser ver o mesmo assunto de outro jeito. Não é obrigatório: a lição acima é suficiente para as tarefas.',
  },
  tarefas: {
    titulo: 'Projeto OficinaPro',
    subtitulo: 'A demanda do dia, do jeito que o cliente passaria. Você escreve todo o código; a dica aponta o caminho, nunca a resposta.',
  },
  exercicios: { titulo: 'Exercícios', subtitulo: 'Resolva no papel e digite a resposta para corrigir.' },
  material: { titulo: 'No material do professor', subtitulo: 'Onde este assunto aparece nos arquivos da disciplina.' },
}

// as âncoras da lição não usam href="#...", porque o hash da URL é a rota do site
const rolarAte = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

function Indice({ titulos }: { titulos: string[] }) {
  return (
    <nav aria-label="Nesta lição" className="rounded-2xl border border-borda bg-superficie p-5 shadow-sm">
      <p className="text-sm font-semibold text-texto">Nesta lição</p>
      <ol className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
        {titulos.map((t, i) => (
          <li key={t}>
            <button
              onClick={() => rolarAte(slug(t))}
              className="flex cursor-pointer gap-2 text-left text-[0.95rem] leading-snug text-suave hover:text-destaque"
            >
              <span className="font-mono text-xs leading-6 text-destaque">{String(i + 1).padStart(2, '0')}</span>
              {t}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}

interface Props {
  dia: TipoDia
  trilha: Trilha
  progresso: Progresso
  onAlterar: (id: string, status: Status) => void
  anterior?: TipoDia
  proximo?: TipoDia
  irPara: (numero: number | null, item?: string) => void
}

export default function Dia({ dia, trilha, progresso, onAlterar, anterior, proximo, irPara }: Props) {
  const unidade = trilha.textos.unidade
  const secao = (s: SecaoUnidade) => ({ ...SECOES_PADRAO[s], ...trilha.textos.secoes?.[s] })
  const itens = itensDoDia(dia, trilha.foco)
  const feitos = contarConcluidos(itens, progresso)
  const Visualizacao = trilha.visualizacoes[dia.numero]
  const licaoLida = statusDe(progresso, idLicao(dia)) === 'Concluido'
  const titulos = titulosDaLicao(dia.licao)
  const exercicios = dia.exercicios ?? []
  const material = dia.material ?? []
  const pendentes = requisitosPendentes(dia, trilha.dias, progresso)
  const contar = (ids: string[]) => contarConcluidos(ids, progresso)

  // A ordem das seções: quem estuda do zero lê antes de praticar; com o foco em exercícios,
  // a página abre nos exercícios e a lição fica embaixo, como consulta.
  const foco = trilha.foco === 'exercicios' && exercicios.length > 0
  const ordem: SecaoUnidade[] = foco
    ? ['exercicios', 'quiz', 'visualizacao', 'licao', 'estudar', 'material', 'curso', 'tarefas']
    : ['roteiro', 'estudar', 'visualizacao', 'licao', 'quiz', 'exercicios', 'material', 'curso', 'tarefas']
  const partes: Record<SecaoUnidade, ReactNode> = {
    roteiro: (
      <Secao {...secao('roteiro')}>
        <ol className="relative space-y-4 border-l-2 border-borda pl-6">
          {dia.roteiro.map((b) => (
            <li key={b.atividade} className="relative">
              <span className="absolute top-1.5 -left-[1.95rem] h-3.5 w-3.5 rounded-full border-2 border-destaque bg-fundo" aria-hidden />
              <p className="font-mono text-sm text-destaque">{b.tempo}</p>
              <p className="leading-relaxed text-texto">{b.atividade}</p>
            </li>
          ))}
        </ol>
      </Secao>
    ),
    estudar: (
      <Secao {...secao('estudar')}>
        <ol className="grid gap-4 sm:grid-cols-2">
          {dia.estudar.map((item, i) => (
            <li
              key={item}
              className="flex gap-3 rounded-xl border border-borda bg-superficie p-4 leading-snug text-texto shadow-sm transition-colors hover:border-destaque/60"
            >
              <span className="font-mono text-sm font-medium text-destaque">{String(i + 1).padStart(2, '0')}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </Secao>
    ),
    visualizacao:
      Visualizacao && (
        <Secao {...secao('visualizacao')}>
          <Visualizacao />
        </Secao>
      ),
    licao: (
      <Secao id="licao" {...secao('licao')}>
        {titulos.length > 2 && <Indice titulos={titulos} />}
        <Licao texto={dia.licao} />
        <div
          className={`flex flex-col gap-4 rounded-2xl border-2 p-5 sm:flex-row sm:items-center sm:justify-between ${
            licaoLida ? 'border-emerald-500/60 bg-emerald-500/10' : 'border-dashed border-borda'
          }`}
        >
          <div>
            <p className="font-display text-xl font-bold text-texto">{licaoLida ? 'Lição lida' : 'Chegou até aqui?'}</p>
            <p className="text-suave">
              {licaoLida
                ? `Agora é com o teste rápido e ${exercicios.length ? 'os exercícios' : 'as tarefas do projeto'}.`
                : `Marque a lição como lida. Ela conta no seu progresso ${unidade === 'Aula' ? 'da aula' : `do ${unidade.toLowerCase()}`}.`}
            </p>
          </div>
          <button
            onClick={() => onAlterar(idLicao(dia), licaoLida ? 'NaoComecei' : 'Concluido')}
            className={`shrink-0 cursor-pointer rounded-lg px-5 py-2.5 font-medium transition-colors ${
              licaoLida ? 'border border-borda bg-superficie text-suave hover:text-texto' : 'bg-destaque text-sobre-destaque hover:bg-destaque-forte'
            }`}
          >
            {licaoLida ? 'Desmarcar' : 'Terminei de ler'}
          </button>
        </div>
      </Secao>
    ),
    quiz: (
      <Secao id="quiz" {...secao('quiz')}>
        <Quiz key={dia.numero} perguntas={dia.quiz} />
      </Secao>
    ),
    exercicios:
      exercicios.length > 0 && (
        <Secao
          id="exercicios"
          {...secao('exercicios')}
          extra={
            <span className="shrink-0 rounded-md bg-destaque-claro px-2.5 py-1 font-mono text-sm text-destaque">
              {contar(exercicios.map((e) => e.id))} de {exercicios.length}
            </span>
          }
        >
          <div className="space-y-6">
            {exercicios.map((e, i) => (
              <Exercicio key={e.id} exercicio={e} ordem={i + 1} status={statusDe(progresso, e.id)} onAlterar={(s) => onAlterar(e.id, s)} />
            ))}
          </div>
        </Secao>
      ),
    material:
      material.length > 0 && (
        <Secao {...secao('material')}>
          <ul className="grid gap-3 sm:grid-cols-2">
            {material.map((m) => (
              <li key={m.fonte + m.trecho} className="rounded-xl border border-borda bg-superficie p-4 shadow-sm">
                <p className="font-mono text-sm text-destaque">{m.fonte}</p>
                <p className="mt-0.5 text-sm text-suave">{m.trecho}</p>
                <p className="mt-1 leading-snug text-texto/90">{m.sobre}</p>
              </li>
            ))}
          </ul>
        </Secao>
      ),
    curso:
      (dia.aulas.length > 0 || dia.leituras.length > 0) && (
        <Secao {...secao('curso')}>
          <div className="grid gap-6 md:grid-cols-2">
            {dia.aulas.length > 0 && (
              <div className="space-y-3">
                <p className="text-sm font-semibold text-texto">Aulas do Macoratti (Udemy)</p>
                <ul className="space-y-3">
                  {dia.aulas.map((a) => (
                    <li key={a.aulas + a.sobre} className="rounded-xl border border-borda bg-superficie p-4 shadow-sm">
                      <p className="font-mono text-sm text-destaque">
                        Seção {a.secao} · aulas {a.aulas}
                      </p>
                      <p className="mt-1 leading-snug text-texto/90">{a.sobre}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {dia.leituras.length > 0 && (
              <div className="space-y-3">
                <p className="text-sm font-semibold text-texto">Documentação oficial</p>
                <ul className="space-y-3">
                  {dia.leituras.map((l) => (
                    <li key={l.url}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-start justify-between gap-3 rounded-xl border border-borda bg-superficie p-4 shadow-sm transition-colors hover:border-destaque"
                      >
                        <span className="leading-snug text-texto group-hover:text-destaque">{l.titulo}</span>
                        <svg viewBox="0 0 20 20" className="mt-1 h-3.5 w-3.5 shrink-0 fill-current text-suave">
                          <path d="M11 3h6v6h-2V6.41l-6.3 6.3-1.4-1.42L13.58 5H11V3zM5 5h3v2H5v8h8v-3h2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
                        </svg>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Secao>
      ),
    tarefas:
      dia.tarefas.length > 0 && (
        <Secao
          {...secao('tarefas')}
          extra={
            <span className="shrink-0 rounded-md bg-destaque-claro px-2.5 py-1 font-mono text-sm text-destaque">
              {contar(dia.tarefas.map((t) => t.id))} de {dia.tarefas.length}
            </span>
          }
        >
          <div className="space-y-6">
            {dia.tarefas.map((t, i) => (
              <Tarefa key={t.id} tarefa={t} ordem={i + 1} status={statusDe(progresso, t.id)} onAlterar={(s) => onAlterar(t.id, s)} />
            ))}
          </div>
        </Secao>
      ),
  }

  return (
    <div className="entrada space-y-20 sm:space-y-28">
      <header className="flex items-start justify-between gap-6">
        <div className="min-w-0 space-y-4">
          <p className="flex flex-wrap items-center gap-2 text-sm text-suave">
            <span className="rounded-md bg-destaque px-2.5 py-1 font-mono font-medium text-sobre-destaque">
              {unidade} {dia.numero}
            </span>
            <Assunto nome={dia.assunto} />
            {dia.prioridade && <SeloPrioridade prioridade={dia.prioridade} />}
            {feitos === itens.length && <SeloConcluido />}
          </p>
          <h1 className="font-display text-5xl leading-[1.05] font-bold tracking-tight text-texto sm:text-6xl">{dia.titulo}</h1>
          <p className="font-display text-xl font-medium text-destaque sm:text-2xl">{dia.resumo}</p>
        </div>
        <div className="hidden flex-col items-center gap-1 sm:flex">
          <Liquido pct={(feitos / itens.length) * 100} tamanho={96} texto={`${feitos}/${itens.length}`} borda={6} fonte={44} />
          <span className="text-xs text-suave">itens</span>
        </div>
      </header>

      <div className="-mt-8 space-y-5 sm:-mt-14">
        {pendentes.length > 0 && !foco && (
          <div role="note" className="rounded-xl border-l-4 border-amber-400 bg-amber-500/10 px-4 py-3 text-texto">
            <p className="font-semibold">Este conteúdo usa o que vem antes.</p>
            <p className="mt-1 text-[0.95rem] text-texto/90">
              Ainda sem a lição marcada como lida:{' '}
              {pendentes.map((p, i) => (
                <span key={p.numero}>
                  {i > 0 && ', '}
                  <button onClick={() => irPara(p.numero)} className="cursor-pointer font-medium text-destaque underline-offset-4 hover:underline">
                    {unidade} {p.numero} ({p.titulo})
                  </button>
                </span>
              ))}
              . Dá para seguir, mas se algo parecer mágico, volte lá primeiro.
            </p>
          </div>
        )}
        <div className="space-y-5 text-lg leading-relaxed text-texto/90">
          {dia.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {foco && (
          <nav aria-label="Nesta página" className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-suave">Nesta página:</span>
            <button onClick={() => rolarAte('exercicios')} className="cursor-pointer rounded-lg bg-destaque px-3 py-1.5 font-medium text-sobre-destaque hover:bg-destaque-forte">
              Exercícios ({contar(exercicios.map((e) => e.id))}/{exercicios.length})
            </button>
            <button onClick={() => rolarAte('quiz')} className="cursor-pointer rounded-lg border border-borda px-3 py-1.5 text-texto hover:border-destaque">
              Teste rápido
            </button>
            <button onClick={() => rolarAte('licao')} className="cursor-pointer rounded-lg border border-borda px-3 py-1.5 text-texto hover:border-destaque">
              Revisar a teoria
            </button>
          </nav>
        )}
      </div>

      {ordem.map((k) => (
        <Fragment key={k}>{partes[k]}</Fragment>
      ))}

      <nav className="flex flex-col gap-4 border-t border-borda pt-10 sm:flex-row sm:justify-between">
        {anterior ? (
          <button onClick={() => irPara(anterior.numero)} className="group cursor-pointer text-left">
            <span className="block text-sm text-suave">
              ← {unidade} {anterior.numero}
            </span>
            <span className="font-display text-lg font-bold text-texto group-hover:text-destaque">{anterior.titulo}</span>
          </button>
        ) : (
          <span />
        )}
        {proximo && (
          <button onClick={() => irPara(proximo.numero)} className="group cursor-pointer text-left sm:text-right">
            <span className="block text-sm text-suave">
              {unidade} {proximo.numero} →
            </span>
            <span className="font-display text-lg font-bold text-texto group-hover:text-destaque">{proximo.titulo}</span>
          </button>
        )}
      </nav>
    </div>
  )
}
