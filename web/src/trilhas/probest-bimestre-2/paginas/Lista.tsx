import Exercicio from '../../../components/Exercicio.tsx'
import Quiz from '../../../components/Quiz.tsx'
import Secao from '../../../components/Secao.tsx'
import { statusDe } from '../../../status.ts'
import type { PropsPagina } from '../../../tipos.ts'
import { parte1, parte2 } from './lista-dados.ts'

// Onde estão, na trilha, os outros exercícios que o professor passou
const OUTROS = [
  { fonte: 'Aula 7 · Tarefa, item a', topico: 2, id: 't2-tarefa-1a' },
  { fonte: 'Aula 7 · Tarefa, item b', topico: 3, id: 't3-tarefa-1b' },
  { fonte: 'Aula 7 · Tarefa, item c', topico: 3, id: 't3-tarefa-1c' },
  { fonte: 'Exercícios de Probabilidades · questão 1', topico: 4, id: 't4-dado-duas-vezes' },
  { fonte: 'Exercícios de Probabilidades · questão 2', topico: 4, id: 't4-dois-dados' },
  { fonte: 'Exercícios de Probabilidades · questão 3', topico: 6, id: 't6-cartas-sem-reposicao' },
  { fonte: 'Exercícios de Probabilidades · questão 4', topico: 6, id: 't6-cartas-com-reposicao' },
  { fonte: 'Exercícios de Probabilidades · questão 5', topico: 5, id: 't5-urna' },
]

export default function Lista({ trilha, progresso, onAlterar, irPara }: PropsPagina) {
  const feitos = parte2.filter((e) => statusDe(progresso, e.id) === 'Concluido').length
  const titulo = (n: number) => trilha.dias.find((d) => d.numero === n)?.titulo ?? ''

  return (
    <div className="entrada space-y-16">
      <header className="space-y-4">
        <p className="font-display text-xl font-medium text-destaque">Material do professor</p>
        <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-texto sm:text-6xl">Lista do 2º bimestre</h1>
        <p className="text-lg leading-relaxed text-texto/85">
          A lista completa, com os enunciados originais. Na Parte 1, cada alternativa marcada mostra o comentário na hora. Na Parte 2, as
          respostas são corrigidas e entram no seu progresso. Quando algo no enunciado é ambíguo, o comentário avisa.
        </p>
      </header>

      <Secao titulo="Parte 1 · 40 questões objetivas" subtitulo="1 a 25: conceitos diretos. 26 a 35: julgue as afirmações I, II e III. 36 a 40: asserção e razão. Responda sem consultar e leia o comentário de cada uma, inclusive das que acertar.">
        <Quiz perguntas={parte1} />
      </Secao>

      <Secao
        id="parte-2"
        titulo="Parte 2 · 7 questões"
        subtitulo="As questões de conta. Use as dicas antes de abrir a resolução."
        extra={<span className="shrink-0 rounded-md bg-destaque-claro px-2.5 py-1 font-mono text-sm text-destaque">{feitos} de {parte2.length}</span>}
      >
        <div className="space-y-6">
          {parte2.map((e, i) => (
            <div key={e.id} className="space-y-2">
              <p className="text-sm text-suave">
                Assunto do{' '}
                <button onClick={() => irPara(e.topico, 'licao')} className="cursor-pointer font-medium text-destaque hover:underline">
                  {trilha.textos.unidade} {e.topico}: {titulo(e.topico)}
                </button>
              </p>
              <Exercicio exercicio={e} ordem={i + 1} status={statusDe(progresso, e.id)} onAlterar={(s) => onAlterar(e.id, s)} />
            </div>
          ))}
        </div>
      </Secao>

      <Secao titulo="Os outros exercícios do professor" subtitulo="A tarefa da Aula 7 e os Exercícios de Probabilidades estão resolvidos dentro dos tópicos, junto com o conteúdo que usam.">
        <ul className="divide-y divide-borda overflow-hidden rounded-2xl border border-borda bg-superficie shadow-sm">
          {OUTROS.map((o) => {
            const ex = trilha.dias.find((d) => d.numero === o.topico)?.exercicios?.find((x) => x.id === o.id)
            const feito = statusDe(progresso, o.id) === 'Concluido'
            return (
              <li key={o.id}>
                <button
                  onClick={() => irPara(o.topico, `t-${o.id}`)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-fundo"
                >
                  <span className="min-w-0">
                    <span className="block font-medium text-texto">{o.fonte}</span>
                    <span className="block text-sm text-suave">
                      {trilha.textos.unidade} {o.topico} · {ex?.titulo}
                    </span>
                  </span>
                  <span className={`shrink-0 text-sm ${feito ? 'font-medium text-destaque' : 'text-suave'}`}>{feito ? 'Concluído' : 'Abrir'}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </Secao>
    </div>
  )
}
