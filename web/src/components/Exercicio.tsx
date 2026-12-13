import { useState } from 'react'
import type { Armadilha, Exercicio as TipoExercicio, ItemExercicio, NivelExercicio, Resposta, Status } from '../tipos.ts'
import { diagnosticar, type ContextoItem } from './diagnostico.ts'
import { Md } from './Licao.tsx'

export const NIVEIS_EXERCICIO: Record<NivelExercicio, { rotulo: string; ponto: string }> = {
  basico: { rotulo: 'básico', ponto: 'bg-emerald-500' },
  intermediario: { rotulo: 'intermediário', ponto: 'bg-amber-500' },
  avancado: { rotulo: 'avançado', ponto: 'bg-rose-500' },
}

const CORES_STATUS: Record<Status, string> = {
  NaoComecei: 'border-borda',
  Fazendo: 'border-amber-400',
  Concluido: 'border-emerald-500/70',
}

// depois de quantas tentativas erradas no mesmo item a correção aparece sozinha
const ERROS_ATE_CORRECAO = 2

// ---------- leitura e conferência de números ----------

// Aceita "0,25", "0.25", "1/4", "25%", "1.038.080", "≈ 2,15". Devolve null se não for número.
export function lerNumero(texto: string): { valor: number; porcento: boolean } | null {
  let t = texto.trim().replace(/\s+/g, '').replace(/^[≈~=]+/, '')
  if (!t) return null
  const porcento = t.endsWith('%')
  if (porcento) t = t.slice(0, -1)

  const num = (s: string) => {
    if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.') // vírgula decimal, pontos de milhar
    else if ((s.match(/\./g) ?? []).length > 1) s = s.replace(/\./g, '') // 1.038.080
    return s === '' || s === '-' ? NaN : Number(s)
  }

  const fracao = t.match(/^(-?[\d.,]+)\/([\d.,]+)$/)
  const valor = fracao ? num(fracao[1]) / num(fracao[2]) : num(t)
  return Number.isFinite(valor) ? { valor, porcento } : null
}

const perto = (v: number, alvo: number, tolerancia?: number) =>
  Math.abs(v - alvo) <= (tolerancia ?? Math.max(Math.abs(alvo) * 0.02, 0.0001))

// "18%" vale 0,18 quando a resposta é uma probabilidade, e 18 quando é um CV em %.
// Sem o %, "18" também é aceito para 0,18, com um aviso de notação.
function candidatos(lido: { valor: number; porcento: boolean }, alvo: number) {
  if (lido.porcento) return [{ v: alvo <= 1 ? lido.valor / 100 : lido.valor, aviso: false }]
  const lista = [{ v: lido.valor, aviso: false }]
  if (alvo <= 1 && lido.valor > 1 && lido.valor <= 100) lista.push({ v: lido.valor / 100, aviso: true })
  return lista
}

export type Veredito =
  | { tipo: 'vazio' }
  | { tipo: 'invalido' }
  | { tipo: 'certo'; aviso?: string }
  // armadilha: erro típico cadastrado no exercício; palpites: hipóteses do diagnóstico automático
  | { tipo: 'errado'; armadilha?: Armadilha; porQueNao?: string; palpites?: string[] }

export function corrigir(resposta: Resposta, entrada: string | number | undefined, contexto?: ContextoItem): Veredito {
  if (resposta.tipo === 'opcao') {
    if (entrada === undefined || entrada === '') return { tipo: 'vazio' }
    const i = Number(entrada)
    return i === resposta.correta ? { tipo: 'certo' } : { tipo: 'errado', porQueNao: resposta.porQueNao?.[i] }
  }
  if (entrada === undefined || String(entrada).trim() === '') return { tipo: 'vazio' }
  const lido = lerNumero(String(entrada))
  if (!lido) return { tipo: 'invalido' }
  for (const c of candidatos(lido, resposta.valor)) {
    if (perto(c.v, resposta.valor, resposta.tolerancia))
      return {
        tipo: 'certo',
        aviso: c.aviso ? 'Valor certo, mas atenção à notação: probabilidade se escreve como 0,18 ou 18% (com o símbolo).' : undefined,
      }
  }
  const armadilha = resposta.armadilhas?.find((a) => candidatos(lido, a.valor).some((c) => perto(c.v, a.valor)))
  if (armadilha) return { tipo: 'errado', armadilha }
  return { tipo: 'errado', palpites: diagnosticar(lido.valor, lido.porcento, resposta.valor, contexto ?? { rotulo: '' }) }
}

export const gabarito = (r: Resposta) => (r.tipo === 'numero' ? r.exibir : `${String.fromCharCode(97 + r.correta)}) ${r.opcoes[r.correta]}`)

// ---------- componente ----------

interface Props {
  exercicio: TipoExercicio
  ordem: number
  status: Status
  onAlterar: (s: Status) => void
}

export default function Exercicio({ exercicio: ex, ordem, status, onAlterar }: Props) {
  const [entradas, setEntradas] = useState<Record<number, string>>({})
  const [vereditos, setVereditos] = useState<Veredito[] | null>(null)
  const [erros, setErros] = useState<Record<number, number>>({})
  const [abertos, setAbertos] = useState<Record<number, boolean>>({})
  const [dicas, setDicas] = useState(0)
  const [solucao, setSolucao] = useState(false)
  const [tentativas, setTentativas] = useState(0)

  const nivel = NIVEIS_EXERCICIO[ex.nivel]
  const tudoCerto = vereditos?.every((v) => v.tipo === 'certo') ?? false
  const feito = status === 'Concluido'

  const conferir = () => {
    const resultado = ex.itens.map((it, i) => corrigir(it.resposta, entradas[i], { rotulo: it.rotulo, metodo: ex.metodo }))
    setVereditos(resultado)
    if (resultado.every((v) => v.tipo === 'vazio' || v.tipo === 'invalido')) return
    setTentativas((t) => t + 1)
    setErros((e) => {
      const novo = { ...e }
      resultado.forEach((v, i) => {
        if (v.tipo === 'errado') novo[i] = (novo[i] ?? 0) + 1
      })
      return novo
    })
    if (resultado.every((v) => v.tipo === 'certo')) {
      onAlterar('Concluido')
      setSolucao(true) // acertou tudo: a resolução abre para explicar o caminho
    } else if (status === 'NaoComecei') onAlterar('Fazendo')
  }

  const refazer = () => {
    setEntradas({})
    setVereditos(null)
    setErros({})
    setAbertos({})
    setDicas(0)
    setSolucao(false)
  }

  const mudar = (i: number, valor: string) => {
    setEntradas((e) => ({ ...e, [i]: valor }))
    // ao editar, a correção antiga daquele item deixa de valer
    setVereditos((v) => (v ? v.map((x, j) => (j === i ? { tipo: 'vazio' } : x)) : v))
  }

  return (
    <article id={`t-${ex.id}`} className={`scroll-mt-28 rounded-2xl border bg-superficie p-5 shadow-sm transition-colors sm:p-6 ${CORES_STATUS[status]}`}>
      <div className="flex items-start gap-4">
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-sm transition-colors ${
            feito ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-borda text-suave'
          }`}
        >
          {feito ? (
            <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-label="resolvido">
              <path d="M7.6 13.2 4.4 10l-1.2 1.2 4.4 4.4 9.2-9.2-1.2-1.2z" />
            </svg>
          ) : (
            ordem
          )}
        </span>
        <div className="min-w-0 flex-1 space-y-4">
          <div>
            <h3 className="font-display text-xl leading-tight font-bold text-texto sm:text-2xl">{ex.titulo}</h3>
            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-suave">
              <span className="inline-flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${nivel.ponto}`} />
                {nivel.rotulo}
              </span>
              {ex.fonte && <span className="font-mono text-xs">{ex.fonte}</span>}
              {status === 'Fazendo' && <span className="text-amber-700 escuro:text-amber-300">em andamento</span>}
            </p>
          </div>

          <div className="text-[1.05rem] text-texto/90">
            <Md texto={ex.enunciado} />
          </div>

          <div className="space-y-3">
            {ex.itens.map((it, i) => (
              <CampoItem
                key={i}
                indice={i}
                item={it}
                valor={entradas[i] ?? ''}
                veredito={vereditos?.[i]}
                aberto={!!abertos[i] || (erros[i] ?? 0) >= ERROS_ATE_CORRECAO}
                automatico={!abertos[i] && (erros[i] ?? 0) >= ERROS_ATE_CORRECAO}
                onAbrir={() => setAbertos((a) => ({ ...a, [i]: true }))}
                onMudar={(v) => mudar(i, v)}
                onEnter={conferir}
                idBase={ex.id}
              />
            ))}
          </div>

          {vereditos && <Resultado vereditos={vereditos} tudoCerto={tudoCerto} metodo={ex.metodo} tentativas={tentativas} />}

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={conferir}
              className="cursor-pointer rounded-lg bg-destaque px-4 py-2 font-medium text-sobre-destaque transition-colors hover:bg-destaque-forte"
            >
              {vereditos && !tudoCerto ? 'Corrigir de novo' : 'Corrigir'}
            </button>
            {dicas < ex.dicas.length && (
              <button
                onClick={() => setDicas((d) => d + 1)}
                className="cursor-pointer rounded-lg border border-amber-400 px-3 py-2 text-sm font-medium text-amber-800 transition-colors hover:bg-amber-500/10 escuro:text-amber-300"
              >
                {dicas === 0 ? 'Quero uma dica' : 'Outra dica'} ({dicas + 1}/{ex.dicas.length})
              </button>
            )}
            <button
              onClick={() => setSolucao((s) => !s)}
              className="cursor-pointer rounded-lg border border-borda px-3 py-2 text-sm text-suave transition-colors hover:border-destaque hover:text-texto"
            >
              {solucao ? 'Esconder a resolução' : tudoCerto ? 'Ver a resolução comentada' : tentativas === 0 ? 'Desistir e ver a resolução' : 'Ver a resolução completa'}
            </button>
            {(vereditos || dicas > 0 || solucao) && (
              <button onClick={refazer} className="cursor-pointer px-2 py-2 text-sm text-suave underline-offset-4 hover:text-texto hover:underline">
                Refazer do zero
              </button>
            )}
          </div>

          {dicas > 0 && (
            <ol className="space-y-2">
              {ex.dicas.slice(0, dicas).map((d, i) => (
                <li key={i} className="entrada flex gap-3 rounded-xl border-l-4 border-amber-400 bg-amber-500/10 px-4 py-2.5 text-texto">
                  <span className="font-mono text-sm text-amber-700 escuro:text-amber-300">dica {i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <Md texto={d} />
                  </div>
                </li>
              ))}
            </ol>
          )}

          {solucao && (
            <div className="entrada space-y-3 rounded-xl border-l-4 border-emerald-500 bg-emerald-500/10 px-5 py-4 text-texto">
              <p className="text-sm font-semibold tracking-wide text-emerald-700 uppercase escuro:text-emerald-300">
                {tudoCerto ? 'Por que está certo: a resolução comentada' : 'Resolução comentada'}
                {ex.metodo ? ` · ${ex.metodo}` : ''}
              </p>
              <Md texto={ex.solucao} />
              <div className="border-t border-emerald-500/30 pt-3">
                <p className="text-sm font-semibold text-texto">Gabarito</p>
                <ul className="mt-1 space-y-0.5 text-[0.95rem]">
                  {ex.itens.map((it, i) => (
                    <li key={i}>
                      <span className="text-suave">{it.rotulo}: </span>
                      <Md linha texto={gabarito(it.resposta)} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

interface CampoProps {
  indice: number
  item: ItemExercicio
  valor: string
  veredito?: Veredito
  aberto: boolean // a correção do item está à mostra
  automatico: boolean // ... porque o aluno já errou o item várias vezes
  onAbrir: () => void
  onMudar: (v: string) => void
  onEnter: () => void
  idBase: string
}

function CampoItem({ indice, item, valor, veredito, aberto, automatico, onAbrir, onMudar, onEnter, idBase }: CampoProps) {
  const r = item.resposta
  const borda =
    veredito?.tipo === 'certo' ? 'border-emerald-500' : veredito?.tipo === 'errado' ? 'border-rose-500' : 'border-borda focus-within:border-destaque'
  const feedback = (
    <Feedback item={item} veredito={veredito} digitado={r.tipo === 'opcao' ? undefined : valor} aberto={aberto} automatico={automatico} onAbrir={onAbrir} />
  )

  if (r.tipo === 'opcao') {
    return (
      <fieldset className="space-y-2">
        <legend className="mb-1 text-[0.95rem] font-medium text-texto">
          <Md linha texto={item.rotulo} />
        </legend>
        <div className="grid gap-2">
          {r.opcoes.map((o, j) => {
            const marcada = valor === String(j)
            const cor =
              marcada && veredito?.tipo === 'certo'
                ? 'border-emerald-500 bg-emerald-500/10'
                : marcada && veredito?.tipo === 'errado'
                  ? 'border-rose-500 bg-rose-500/10'
                  : marcada
                    ? 'border-destaque bg-destaque-claro'
                    : 'border-borda hover:border-destaque/60'
            return (
              <label key={j} className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-2.5 leading-snug text-texto transition-colors ${cor}`}>
                <input
                  type="radio"
                  name={`${idBase}-${indice}`}
                  checked={marcada}
                  onChange={() => onMudar(String(j))}
                  className="mt-1 accent-destaque"
                />
                <span className="mt-0.5 font-mono text-sm text-suave">{String.fromCharCode(97 + j)})</span>
                <span className="min-w-0">
                  <Md linha texto={o} />
                </span>
              </label>
            )
          })}
        </div>
        {feedback}
      </fieldset>
    )
  }

  return (
    <div className="space-y-1.5">
      <label className={`flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border bg-fundo px-4 py-2.5 transition-colors ${borda}`}>
        <span className="min-w-0 flex-1 text-[0.95rem] font-medium text-texto">
          <Md linha texto={item.rotulo} />
        </span>
        <input
          value={valor}
          onChange={(e) => onMudar(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onEnter()}
          inputMode="decimal"
          placeholder={r.formato ?? 'sua resposta'}
          aria-label={item.rotulo.replace(/\$/g, '')}
          className="w-40 rounded-md border border-borda bg-superficie px-3 py-1.5 font-mono text-texto outline-none focus:border-destaque sm:w-48"
        />
      </label>
      {feedback}
    </div>
  )
}

interface FeedbackProps {
  item: ItemExercicio
  veredito?: Veredito
  digitado?: string
  aberto: boolean
  automatico: boolean
  onAbrir: () => void
}

// O comentário embaixo de cada item: por que está certo, ou onde pode estar o erro e a correção.
export function Feedback({ item, veredito, digitado, aberto, automatico, onAbrir }: FeedbackProps) {
  if (!veredito || veredito.tipo === 'vazio') return null
  if (veredito.tipo === 'invalido')
    return <p className="pl-1 text-sm text-amber-700 escuro:text-amber-300">Não entendi o número. Use vírgula ou ponto (0,25), fração (1/4) ou porcentagem (25%).</p>

  const r = item.resposta
  if (veredito.tipo === 'certo')
    return (
      <div className="entrada space-y-1 rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-texto">
        <p className="font-semibold text-emerald-700 escuro:text-emerald-300">✓ Certo.{veredito.aviso ? ` ${veredito.aviso}` : ''}</p>
        {r.tipo === 'numero' && (
          <p>
            <span className="font-medium">A conta: </span>
            <Md linha texto={r.exibir} />
          </p>
        )}
        {item.porque && (
          <div>
            <span className="font-medium">Por quê: </span>
            <Md linha texto={item.porque} />
          </div>
        )}
      </div>
    )

  return (
    <div className="entrada space-y-2 rounded-lg bg-rose-500/10 px-3 py-2.5 text-sm text-texto">
      <p className="font-semibold text-rose-700 escuro:text-rose-300">{r.tipo === 'opcao' ? '✗ Não é essa alternativa.' : '✗ Esse não é o valor.'}</p>

      {veredito.armadilha ? (
        <div>
          <p className="font-medium">Onde está o erro (é um erro comum):</p>
          <Md texto={veredito.armadilha.explicacao} />
        </div>
      ) : veredito.porQueNao ? (
        <div>
          <p className="font-medium">Por que essa não serve:</p>
          <Md texto={veredito.porQueNao} />
        </div>
      ) : veredito.palpites && veredito.palpites.length > 0 ? (
        <div>
          <p className="font-medium">Onde pode estar o erro:</p>
          <ul className="mt-0.5 list-disc space-y-1 pl-5">
            {veredito.palpites.map((p) => (
              <li key={p}>
                <Md linha texto={p} />
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-suave">
          Não reconheci nesse valor um erro típico. Refaça a conta com calma ou compare com a correção, etapa por etapa, para achar onde o seu caminho se separou.
        </p>
      )}

      {aberto ? (
        <div className="entrada rounded-md border border-borda bg-superficie px-3 py-2">
          <p className="font-semibold text-texto">{automatico ? 'Depois de duas tentativas, a correção deste item:' : 'Correção deste item:'}</p>
          {digitado !== undefined && digitado.trim() !== '' && (
            <p className="text-suave">
              Você respondeu <span className="font-mono text-texto">{digitado.trim()}</span>.
            </p>
          )}
          <p className="mt-0.5">
            <span className="font-medium">{r.tipo === 'opcao' ? 'A certa: ' : 'O certo: '}</span>
            <Md linha texto={gabarito(r)} />
          </p>
          {item.porque && (
            <div className="mt-0.5">
              <span className="font-medium">Por quê: </span>
              <Md linha texto={item.porque} />
            </div>
          )}
          <p className="mt-1 text-xs text-suave">Corrija o campo e clique em "Corrigir de novo" para fechar o exercício.</p>
        </div>
      ) : (
        <button onClick={onAbrir} className="cursor-pointer text-sm font-medium text-destaque underline-offset-4 hover:underline">
          Ver a correção deste item
        </button>
      )}
    </div>
  )
}

function Resultado({ vereditos, tudoCerto, metodo, tentativas }: { vereditos: Veredito[]; tudoCerto: boolean; metodo?: string; tentativas: number }) {
  const respondidos = vereditos.filter((v) => v.tipo !== 'vazio' && v.tipo !== 'invalido').length
  if (respondidos === 0) return <p className="text-sm text-suave">Preencha pelo menos um item para corrigir.</p>
  const certos = vereditos.filter((v) => v.tipo === 'certo').length
  if (tudoCerto)
    return (
      <p className="entrada rounded-xl border-l-4 border-emerald-500 bg-emerald-500/10 px-4 py-3 text-texto">
        <strong className="font-semibold">Resolvido{tentativas > 1 ? ` na ${tentativas}ª tentativa` : ' de primeira'}!</strong>{' '}
        {metodo && (
          <>
            Método: <strong className="font-semibold">{metodo}</strong>.{' '}
          </>
        )}
        Embaixo de cada item está a conta, e a resolução comentada abriu logo abaixo: confira se o seu caminho foi o mesmo.
      </p>
    )
  return (
    <p className="entrada rounded-xl border-l-4 border-amber-400 bg-amber-500/10 px-4 py-3 text-texto">
      {certos} de {vereditos.length} {vereditos.length === 1 ? 'item certo' : 'itens certos'}. Embaixo de cada item errado está onde pode estar o
      erro. Corrija e tente de novo; se preferir, abra a correção do item.
    </p>
  )
}
