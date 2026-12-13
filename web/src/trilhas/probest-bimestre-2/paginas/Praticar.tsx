import { useEffect, useMemo, useState, type ReactNode } from 'react'
import Exercicio, { NIVEIS_EXERCICIO } from '../../../components/Exercicio.tsx'
import Secao from '../../../components/Secao.tsx'
import { statusDe } from '../../../status.ts'
import type { Exercicio as TipoExercicio, NivelExercicio, PropsPagina, Status } from '../../../tipos.ts'
import { parte2 } from './lista-dados.ts'

// Treino livre: todos os exercícios corrigidos da trilha num lugar só, com filtros e um modo "um por vez".
// O progresso é o mesmo dos tópicos (mesmos ids): resolver aqui marca lá, e vice-versa.

type Origem = number | 'lista'
type Situacao = 'todos' | 'afazer' | 'fazendo' | 'feitos'
type Modo = 'lista' | 'um'

interface Item {
  ex: TipoExercicio
  origem: Origem
  topico: number // tópico do assunto (para "revisar a teoria")
}

interface Filtros {
  origem: Origem | 'todas'
  nivel: NivelExercicio | 'todos'
  situacao: Situacao
  modo: Modo
}

const PADRAO: Filtros = { origem: 'todas', nivel: 'todos', situacao: 'afazer', modo: 'lista' }

const SITUACOES: { id: Situacao; rotulo: string }[] = [
  { id: 'afazer', rotulo: 'Ainda não resolvidos' },
  { id: 'fazendo', rotulo: 'Em andamento' },
  { id: 'feitos', rotulo: 'Resolvidos' },
  { id: 'todos', rotulo: 'Todos' },
]

const combina = (s: Status, situacao: Situacao) =>
  situacao === 'todos' || (situacao === 'afazer' && s !== 'Concluido') || (situacao === 'fazendo' && s === 'Fazendo') || (situacao === 'feitos' && s === 'Concluido')

function lerFiltros(chave: string): Filtros {
  try {
    return { ...PADRAO, ...JSON.parse(localStorage.getItem(chave) ?? '{}') }
  } catch {
    return PADRAO
  }
}

function Chip({ ativo, onClick, children }: { ativo: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={ativo}
      className={`cursor-pointer rounded-lg border px-3 py-1.5 text-sm transition-colors ${
        ativo ? 'border-destaque bg-destaque text-sobre-destaque' : 'border-borda bg-superficie text-texto hover:border-destaque'
      }`}
    >
      {children}
    </button>
  )
}

export default function Praticar({ trilha, progresso, onAlterar, irPara }: PropsPagina) {
  const chave = `praticar-${trilha.id}`
  const [filtros, setFiltros] = useState<Filtros>(() => lerFiltros(chave))
  const [posicao, setPosicao] = useState(0)
  // exercícios em que o aluno mexeu desde a última troca de filtro: continuam na tela mesmo que
  // deixem de combinar com o filtro de situação (senão, ao resolver, sumiriam junto com a explicação)
  const [fixos, setFixos] = useState<Set<string>>(() => new Set())
  const mudar = (f: Partial<Filtros>) => {
    setFiltros((x) => ({ ...x, ...f }))
    setPosicao(0)
    setFixos(new Set())
  }
  const alterar = (id: string, s: Status) => {
    setFixos((f) => new Set(f).add(id))
    onAlterar(id, s)
  }

  useEffect(() => {
    localStorage.setItem(chave, JSON.stringify(filtros))
  }, [chave, filtros])

  const todos: Item[] = useMemo(
    () => [
      ...trilha.dias.flatMap((d) => (d.exercicios ?? []).map((ex) => ({ ex, origem: d.numero as Origem, topico: d.numero }))),
      ...parte2.map((ex) => ({ ex, origem: 'lista' as Origem, topico: ex.topico })),
    ],
    [trilha],
  )

  const st = (it: Item) => statusDe(progresso, it.ex.id)
  const base = todos.filter((it) => (filtros.origem === 'todas' || it.origem === filtros.origem) && (filtros.nivel === 'todos' || it.ex.nivel === filtros.nivel))
  const filtrados = base.filter((it) => combina(st(it), filtros.situacao) || fixos.has(it.ex.id))

  const feitos = todos.filter((it) => st(it) === 'Concluido').length
  const porNivel = (Object.keys(NIVEIS_EXERCICIO) as NivelExercicio[]).map((n) => {
    const doNivel = todos.filter((it) => it.ex.nivel === n)
    return { n, total: doNivel.length, feitos: doNivel.filter((it) => st(it) === 'Concluido').length }
  })
  const origens: { id: Origem; rotulo: string; titulo: string }[] = [
    ...trilha.dias.filter((d) => (d.exercicios ?? []).length > 0).map((d) => ({ id: d.numero as Origem, rotulo: `${d.numero}`, titulo: d.titulo })),
    { id: 'lista', rotulo: 'Lista', titulo: 'Lista do professor, Parte 2' },
  ]
  const contagem = (o: Origem) => {
    const da = todos.filter((it) => it.origem === o)
    return { total: da.length, feitos: da.filter((it) => st(it) === 'Concluido').length }
  }

  const atual = filtrados[Math.min(posicao, Math.max(filtrados.length - 1, 0))]
  const sortear = () => {
    const pendentes = filtrados.filter((it) => st(it) !== 'Concluido' && it !== atual)
    const pool = pendentes.length > 0 ? pendentes : filtrados.filter((it) => it !== atual)
    if (pool.length === 0) return
    const escolhido = pool[Math.floor(Math.random() * pool.length)]
    // o que já foi resolvido sai da fila (no filtro "ainda não resolvidos"); o sorteado entra no lugar
    const fila = filtrados.filter((it) => it === escolhido || combina(st(it), filtros.situacao))
    setFixos(new Set([escolhido.ex.id]))
    setPosicao(fila.indexOf(escolhido))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const andar = (passo: number) => {
    if (filtrados.length === 0) return
    const nova = (posicao + passo + filtrados.length) % filtrados.length
    setPosicao(nova)
  }

  const nomeTopico = (n: number) => trilha.dias.find((d) => d.numero === n)?.titulo ?? ''
  const origemDe = (it: Item) => (it.origem === 'lista' ? `Lista do professor · assunto do ${trilha.textos.unidade} ${it.topico}` : `${trilha.textos.unidade} ${it.topico}`)

  const cabecalhoExercicio = (it: Item) => (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-suave">
      <span className="font-mono text-destaque">{origemDe(it)}</span>
      <span>{nomeTopico(it.topico)}</span>
      <button onClick={() => irPara(it.topico, 'licao')} className="cursor-pointer font-medium text-destaque hover:underline">
        revisar a teoria
      </button>
    </p>
  )

  return (
    <div className="entrada space-y-16">
      <header className="space-y-4">
        <p className="font-display text-xl font-medium text-destaque">Foco em exercícios</p>
        <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-texto sm:text-6xl">Treino de exercícios</h1>
        <p className="text-lg leading-relaxed text-texto/85">
          Todos os {todos.length} exercícios corrigidos do site, dos 8 tópicos e da lista do professor. Errou? A correção diz onde o erro deve estar
          e mostra a conta certa. Acertou? Ela explica por quê. O progresso é o mesmo dos tópicos.
        </p>
      </header>

      <Secao titulo="Seu placar" subtitulo="Clique num tópico para treinar só ele.">
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-borda bg-superficie p-5 shadow-sm">
            <p className="font-display text-4xl font-bold text-texto">
              {feitos}/{todos.length}
            </p>
            <p className="mt-1 text-sm text-suave">resolvidos</p>
          </div>
          {porNivel.map(({ n, total, feitos: f }) => (
            <button
              key={n}
              onClick={() => mudar({ nivel: filtros.nivel === n ? 'todos' : n })}
              className={`cursor-pointer rounded-2xl border bg-superficie p-5 text-left shadow-sm transition-colors hover:border-destaque ${filtros.nivel === n ? 'border-destaque' : 'border-borda'}`}
            >
              <p className="font-display text-4xl font-bold text-texto">
                {f}/{total}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-suave">
                <span className={`h-2 w-2 rounded-full ${NIVEIS_EXERCICIO[n].ponto}`} />
                {NIVEIS_EXERCICIO[n].rotulo}
              </p>
            </button>
          ))}
        </div>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {origens.map((o) => {
            const c = contagem(o.id)
            const pct = c.total ? (c.feitos / c.total) * 100 : 0
            const ativo = filtros.origem === o.id
            return (
              <li key={String(o.id)} className="min-w-0">
                <button
                  onClick={() => mudar({ origem: ativo ? 'todas' : o.id })}
                  className={`w-full cursor-pointer rounded-xl border bg-superficie px-4 py-3 text-left shadow-sm transition-colors hover:border-destaque ${ativo ? 'border-destaque' : 'border-borda'}`}
                >
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="min-w-0 truncate text-sm text-texto">
                      <span className="font-mono text-destaque">{o.id === 'lista' ? 'Lista' : `${trilha.textos.unidade} ${o.rotulo}`}</span> {o.titulo}
                    </span>
                    <span className="shrink-0 font-mono text-xs text-suave">
                      {c.feitos}/{c.total}
                    </span>
                  </span>
                  <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-borda">
                    <span className="block h-full rounded-full bg-destaque transition-all" style={{ width: `${pct}%` }} />
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </Secao>

      <Secao titulo="Exercícios" subtitulo="Escolha o que treinar. No modo um por vez, o próximo é sorteado entre os que você ainda não resolveu.">
        <div className="space-y-3 rounded-2xl border border-borda bg-superficie p-4 shadow-sm sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-20 text-sm text-suave">Assunto</span>
            <Chip ativo={filtros.origem === 'todas'} onClick={() => mudar({ origem: 'todas' })}>
              Todos
            </Chip>
            {origens.map((o) => (
              <Chip key={String(o.id)} ativo={filtros.origem === o.id} onClick={() => mudar({ origem: o.id })}>
                {o.id === 'lista' ? 'Lista' : `${trilha.textos.unidade} ${o.rotulo}`}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-20 text-sm text-suave">Nível</span>
            <Chip ativo={filtros.nivel === 'todos'} onClick={() => mudar({ nivel: 'todos' })}>
              Todos
            </Chip>
            {(Object.keys(NIVEIS_EXERCICIO) as NivelExercicio[]).map((n) => (
              <Chip key={n} ativo={filtros.nivel === n} onClick={() => mudar({ nivel: n })}>
                {NIVEIS_EXERCICIO[n].rotulo}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-20 text-sm text-suave">Situação</span>
            {SITUACOES.map((s) => (
              <Chip key={s.id} ativo={filtros.situacao === s.id} onClick={() => mudar({ situacao: s.id })}>
                {s.rotulo}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-20 text-sm text-suave">Modo</span>
            <Chip ativo={filtros.modo === 'lista'} onClick={() => mudar({ modo: 'lista' })}>
              Lista
            </Chip>
            <Chip ativo={filtros.modo === 'um'} onClick={() => mudar({ modo: 'um' })}>
              Um por vez
            </Chip>
          </div>
        </div>

        {filtrados.length === 0 ? (
          <div className="rounded-2xl border border-emerald-500/50 bg-emerald-500/10 p-6">
            <p className="font-display text-2xl font-bold text-texto">Nada por aqui.</p>
            <p className="mt-1 text-suave">
              {filtros.situacao === 'afazer'
                ? 'Você resolveu todos os exercícios com esses filtros. Troque o assunto ou o nível, ou veja os resolvidos para refazer.'
                : 'Nenhum exercício com esses filtros.'}
            </p>
          </div>
        ) : filtros.modo === 'um' && atual ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-sm text-suave">
                {filtrados.indexOf(atual) + 1} de {filtrados.length}
              </span>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => andar(-1)} className="cursor-pointer rounded-lg border border-borda px-3 py-2 text-sm text-texto hover:border-destaque">
                  ← Anterior
                </button>
                <button onClick={() => andar(1)} className="cursor-pointer rounded-lg border border-borda px-3 py-2 text-sm text-texto hover:border-destaque">
                  Pular →
                </button>
                <button onClick={sortear} className="cursor-pointer rounded-lg bg-destaque px-4 py-2 text-sm font-medium text-sobre-destaque hover:bg-destaque-forte">
                  Sortear outro
                </button>
              </div>
            </div>
            {cabecalhoExercicio(atual)}
            <Exercicio key={atual.ex.id} exercicio={atual.ex} ordem={filtrados.indexOf(atual) + 1} status={st(atual)} onAlterar={(s) => alterar(atual.ex.id, s)} />
            {st(atual) === 'Concluido' && (
              <div className="entrada flex flex-wrap items-center justify-between gap-3 rounded-xl bg-destaque-claro px-5 py-4">
                <span className="text-texto">Resolvido. Leia a resolução comentada acima e siga para o próximo.</span>
                <button onClick={sortear} className="cursor-pointer rounded-lg bg-destaque px-4 py-2 text-sm font-semibold text-sobre-destaque hover:bg-destaque-forte">
                  Próximo exercício
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {filtrados.map((it, i) => (
              <div key={it.ex.id} className="space-y-2">
                {cabecalhoExercicio(it)}
                <Exercicio exercicio={it.ex} ordem={i + 1} status={st(it)} onAlterar={(s) => alterar(it.ex.id, s)} />
              </div>
            ))}
          </div>
        )}
      </Secao>
    </div>
  )
}
