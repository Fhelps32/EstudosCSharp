import { contarConcluidos, idLicao, itensDoDia, proximoPasso, requisitosPendentes, statusDe } from '../status.ts'
import type { Dia, EtapaPlano, Progresso, Trilha, Usuario } from '../tipos.ts'
import { Assunto, SeloConcluido, SeloPrioridade } from './Dia.tsx'
import Liquido from './Liquido.tsx'
import Secao from './Secao.tsx'

interface Navegacao {
  irPara: (numero: number | null, item?: string) => void
  irParaPagina: (pagina: string) => void
}

function Continuar({ trilha, progresso, irPara }: { trilha: Trilha; progresso: Progresso } & Pick<Navegacao, 'irPara'>) {
  const proximo = proximoPasso(trilha.dias, progresso, trilha.foco)
  const { unidade, nomeItem, fim } = trilha.textos

  if (!proximo) {
    return (
      <div className="rounded-2xl border border-emerald-500/50 bg-emerald-500/10 p-6">
        <p className="font-display text-2xl font-bold text-texto">{fim.titulo}</p>
        <p className="mt-1 text-lg text-suave">{fim.texto}</p>
      </div>
    )
  }

  const { dia, atividade } = proximo
  const id = atividade ? atividade.id : idLicao(dia)
  const emAndamento = statusDe(progresso, id) === 'Fazendo'
  return (
    <button
      onClick={() => irPara(dia.numero, atividade ? atividade.ancora : 'licao')}
      className="group flex w-full cursor-pointer flex-col gap-4 rounded-2xl border-2 border-destaque bg-superficie p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
    >
      <span>
        <span className="block text-sm font-medium text-destaque">{emAndamento ? 'Continuar de onde parou' : atividade && trilha.foco === 'exercicios' ? 'Próximo exercício' : 'Próximo passo'}</span>
        <span className="mt-1 block font-display text-2xl font-bold text-texto">{atividade ? atividade.titulo : `Ler a lição: ${dia.titulo}`}</span>
        <span className="mt-0.5 block text-suave">
          {unidade} {dia.numero} · {atividade ? nomeItem : dia.resumo}
        </span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-destaque px-5 py-2.5 font-medium text-sobre-destaque transition-colors group-hover:bg-destaque-forte sm:self-center">
        {emAndamento ? 'Continuar' : 'Começar'}
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
          <path d="M8.6 16.6 10 18l6-6-6-6-1.4 1.4 4.6 4.6z" />
        </svg>
      </span>
    </button>
  )
}

// Dias inteiros até a data (0 = é hoje), contando no fuso de quem está usando.
function diasAte(dataIso: string) {
  const [a, m, d] = dataIso.split('-').map(Number)
  const alvo = new Date(a, m - 1, d)
  const hoje = new Date()
  hoje.setHours(0, 0, 0, 0)
  return Math.round((alvo.getTime() - hoje.getTime()) / 86_400_000)
}

function Contagem({ data, rotulo }: { data: string; rotulo: string }) {
  const n = diasAte(data)
  if (n < 0) return null // data que já passou não vira contagem
  const texto = n > 1 ? `Faltam ${n} dias` : n === 1 ? 'É amanhã' : n === 0 ? 'É hoje' : 'Já passou'
  return (
    <p className="inline-flex flex-wrap items-center gap-2 rounded-lg bg-destaque-claro px-3 py-1.5 text-sm text-texto">
      <span className="font-display font-bold text-destaque">{texto}</span>
      <span className="text-suave">· {rotulo}</span>
    </p>
  )
}

function Plano({ plano, trilha, progresso, irPara, irParaPagina }: { plano: EtapaPlano[]; trilha: Trilha; progresso: Progresso } & Navegacao) {
  return (
    <div className="grid gap-5">
      {plano.map((etapa, i) => (
        <section key={etapa.quando} className="rounded-2xl border border-borda bg-superficie p-5 shadow-sm sm:p-6">
          <p className="flex items-baseline gap-2">
            <span className="font-mono text-sm text-destaque">{String(i + 1).padStart(2, '0')}</span>
            <span className="font-display text-2xl font-bold text-texto">{etapa.quando}</span>
          </p>
          <p className="mt-1 text-suave">{etapa.foco}</p>
          <ol className="mt-4 space-y-2">
            {etapa.blocos.map((b) => {
              const alvo = b.alvo
              const dia = alvo?.unidade ? trilha.dias.find((d) => d.numero === alvo.unidade) : undefined
              const feito = dia ? contarConcluidos(itensDoDia(dia, trilha.foco), progresso) === itensDoDia(dia, trilha.foco).length : false
              const abrir = alvo
                ? () => (alvo.pagina ? irParaPagina(alvo.pagina) : alvo.unidade ? irPara(alvo.unidade, alvo.item) : undefined)
                : undefined
              return (
                <li key={b.tempo + b.atividade} className="flex gap-3 rounded-xl bg-fundo px-4 py-2.5">
                  <span className="w-24 shrink-0 font-mono text-sm leading-6 text-destaque">{b.tempo}</span>
                  <span className="min-w-0 flex-1 leading-relaxed text-texto">
                    {b.atividade}
                    {abrir && (
                      <button onClick={abrir} className="ml-2 cursor-pointer text-sm font-medium whitespace-nowrap text-destaque hover:underline">
                        abrir →
                      </button>
                    )}
                  </span>
                  {feito && (
                    <span className="shrink-0 text-emerald-600" title="concluído">
                      ✓
                    </span>
                  )}
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </div>
  )
}

function CartaoUnidade({ d, trilha, progresso, irPara }: { d: Dia; trilha: Trilha; progresso: Progresso } & Pick<Navegacao, 'irPara'>) {
  const ids = itensDoDia(d, trilha.foco)
  const feitosDia = contarConcluidos(ids, progresso)
  const completo = feitosDia === ids.length
  const pendentes = requisitosPendentes(d, trilha.dias, progresso)
  return (
    <button
      onClick={() => irPara(d.numero)}
      className={`group relative flex cursor-pointer items-center gap-5 overflow-hidden rounded-2xl border bg-superficie p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-destaque hover:shadow-md sm:p-6 ${
        completo ? 'border-emerald-500/60' : 'border-borda'
      }`}
    >
      <span className="pointer-events-none absolute -top-5 right-24 font-display text-[7rem] leading-none font-bold text-destaque/[0.06] transition-colors group-hover:text-destaque/[0.12]">
        {d.numero}
      </span>
      <span className="relative min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2 text-sm text-suave">
          <span className="font-mono text-destaque">
            {trilha.textos.unidade} {d.numero}
          </span>
          <Assunto nome={d.assunto} />
          {d.prioridade && <SeloPrioridade prioridade={d.prioridade} />}
          {completo && <SeloConcluido />}
        </span>
        <span className="mt-0.5 block font-display text-2xl font-bold text-texto transition-colors group-hover:text-destaque">{d.titulo}</span>
        <span className="mt-1 block text-suave">{d.resumo}</span>
        {pendentes.length > 0 && !completo && trilha.foco !== 'exercicios' && (
          <span className="mt-1.5 block text-sm text-amber-700 escuro:text-amber-300">
            Antes: {pendentes.map((p) => `${trilha.textos.unidade} ${p.numero}`).join(', ')}
          </span>
        )}
      </span>
      <span className="relative flex shrink-0 flex-col items-center gap-1">
        <Liquido pct={(feitosDia / ids.length) * 100} tamanho={56} borda={8} />
        <span className="font-mono text-xs text-suave">
          {feitosDia}/{ids.length}
        </span>
      </span>
    </button>
  )
}

export default function Inicio({ usuario, trilha, progresso, irPara, irParaPagina }: { usuario: Usuario; trilha: Trilha; progresso: Progresso } & Navegacao) {
  const dias = trilha.dias
  const todos = dias.flatMap((d) => itensDoDia(d, trilha.foco))
  const feitos = contarConcluidos(todos, progresso)
  const primeiroNome = usuario.nome.split(' ')[0]
  const t = trilha.textos
  const grupos = trilha.modulos ?? [{ titulo: '', descricao: '', unidades: dias.map((d) => d.numero) }]

  return (
    <div className="entrada space-y-20 sm:space-y-24">
      <header className="space-y-10">
        <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl space-y-4">
            <p className="font-display text-xl font-medium text-destaque">Olá, {primeiroNome}!</p>
            <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-texto sm:text-6xl">{trilha.titulo}</h1>
            <p className="text-lg leading-relaxed text-texto/85">{trilha.descricao}</p>
            {trilha.prova && <Contagem {...trilha.prova} />}
          </div>
          <div className="flex flex-col items-center gap-2 self-center">
            <Liquido pct={(feitos / todos.length) * 100} tamanho={168} texto={`${feitos}`} subtexto={`de ${todos.length}`} />
            <span className="text-sm text-suave">{trilha.foco === 'exercicios' ? 'exercícios resolvidos' : 'itens concluídos'}</span>
          </div>
        </div>
        <Continuar trilha={trilha} progresso={progresso} irPara={irPara} />
        {trilha.foco === 'exercicios' && trilha.paginas?.some((p) => p.id === 'praticar') && (
          <button
            onClick={() => irParaPagina('praticar')}
            className="group -mt-6 flex w-full cursor-pointer flex-col gap-1 rounded-2xl border border-borda bg-superficie p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-destaque hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
          >
            <span>
              <span className="block font-display text-xl font-bold text-texto group-hover:text-destaque">Treino livre</span>
              <span className="block text-suave">Todos os exercícios num lugar só: escolha o tópico e o nível, ou treine um por vez, sorteado.</span>
            </span>
            <span className="shrink-0 font-medium text-destaque">Abrir o treino →</span>
          </button>
        )}
      </header>

      <Secao titulo={t.tituloComoUsar} subtitulo={t.subtituloComoUsar}>
        <ol className="grid gap-4 sm:grid-cols-2">
          {t.comoUsar.map(({ titulo, texto }, i) => (
            <li key={titulo} className="rounded-xl border border-borda bg-superficie p-5 shadow-sm">
              <p className="flex items-baseline gap-2 font-display text-xl font-bold text-texto">
                <span className="font-mono text-sm text-destaque">{String(i + 1).padStart(2, '0')}</span>
                {titulo}
              </p>
              <p className="mt-1.5 leading-relaxed text-suave">{texto}</p>
            </li>
          ))}
        </ol>
      </Secao>

      {trilha.plano && (
        <Secao
          titulo={trilha.textoPlano?.titulo ?? "Plano até a prova"}
          subtitulo={
            trilha.textoPlano?.subtitulo ??
            "A sequência recomendada, já dividida pelo tempo que resta. Fundamentos primeiro; o simulado fecha o ciclo e mostra o que revisar."
          }
        >
          <Plano plano={trilha.plano} trilha={trilha} progresso={progresso} irPara={irPara} irParaPagina={irParaPagina} />
        </Secao>
      )}

      <Secao titulo={t.tituloLista} subtitulo={t.subtituloLista}>
        <div className="space-y-12">
          {grupos.map((g) => (
            <div key={g.titulo || 'todas'} className="space-y-5">
              {g.titulo && (
                <div>
                  <p className="font-display text-2xl font-bold text-texto">{g.titulo}</p>
                  <p className="text-suave">{g.descricao}</p>
                </div>
              )}
              <div className="grid gap-5">
                {g.unidades
                  .map((n) => dias.find((d) => d.numero === n))
                  .filter((d): d is Dia => !!d)
                  .map((d) => (
                    <CartaoUnidade key={d.numero} d={d} trilha={trilha} progresso={progresso} irPara={irPara} />
                  ))}
              </div>
            </div>
          ))}

          <div className="grid gap-5 sm:grid-cols-2">
            {(trilha.paginas ?? []).map((p) => (
              <button
                key={p.id}
                onClick={() => irParaPagina(p.id)}
                className="group cursor-pointer rounded-2xl border-2 border-dashed border-borda p-5 text-left transition-colors hover:border-destaque sm:p-6"
              >
                <span className="block font-mono text-sm text-suave">Revisão e treino</span>
                <span className="mt-0.5 block font-display text-2xl font-bold text-texto group-hover:text-destaque">{p.titulo}</span>
              </button>
            ))}
            <button
              onClick={() => irParaPagina('resumo')}
              className="group cursor-pointer rounded-2xl border-2 border-dashed border-borda p-5 text-left transition-colors hover:border-destaque sm:p-6"
            >
              <span className="block font-mono text-sm text-suave">Acompanhamento</span>
              <span className="mt-0.5 block font-display text-2xl font-bold text-texto group-hover:text-destaque">{t.resumo.titulo}</span>
              <span className="mt-1 block text-suave">{t.resumo.subtitulo}</span>
            </button>
          </div>
        </div>
      </Secao>
    </div>
  )
}
