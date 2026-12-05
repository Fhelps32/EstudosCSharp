import Visualizador, { Caixa, type Passo } from '../../../components/visualizacao/Visualizador.tsx'

// Exemplo da lição do Tópico 2: 40, 45, 48, 52, 54, 62, 70
const DADOS = [40, 45, 48, 52, 54, 62, 70]
const MEDIA = 53
const DESVIOS = DADOS.map((x) => x - MEDIA)

const CODIGO = [
  String.raw`\bar{x} = \frac{\sum x_i}{n} = \frac{371}{7} = 53`,
  String.raw`x_i - \bar{x}: \; -13,\ -8,\ -5,\ -1,\ 1,\ 9,\ 17`,
  String.raw`\sum (x_i - \bar{x}) = 0`,
  String.raw`(x_i - \bar{x})^2: \; 169,\ 64,\ 25,\ 1,\ 1,\ 81,\ 289`,
  String.raw`\sum (x_i - \bar{x})^2 = 630`,
  String.raw`s^2 = \frac{630}{7} = 90`,
  String.raw`s = \sqrt{90} \approx 9{,}49`,
  String.raw`CV = \frac{9{,}49}{53} \times 100 \approx 17{,}9\%`,
].join('\n')

interface Estado {
  etapa: number // 0 média, 1 desvios, 2 soma zero, 3 quadrados, 4 soma, 5 variância, 6 desvio, 7 CV
}

const PASSOS: Passo<Estado>[] = [
  { linha: 0, texto: String.raw`Primeiro, o centro: $\bar{x} = 53$. A linha vertical marca a média.`, estado: { etapa: 0 } },
  { linha: 1, texto: 'Cada valor se afasta da média: os desvios. Os da esquerda são negativos; os da direita, positivos.', estado: { etapa: 1 } },
  {
    linha: 2,
    texto: String.raw`Somando os desvios dá **zero**, sempre: os negativos cancelam os positivos. Por isso a soma dos desvios não mede dispersão.`,
    estado: { etapa: 2 },
  },
  { linha: 3, texto: 'A saída é elevar ao quadrado: some o sinal, e desvios grandes passam a pesar muito mais (17 vira 289).', estado: { etapa: 3 } },
  { linha: 4, texto: String.raw`Soma dos quadrados: $630$.`, estado: { etapa: 4 } },
  {
    linha: 5,
    texto: String.raw`Variância: a média dos quadrados. O professor divide por $n = 7$: $s^2 = 90$. A unidade fica ao quadrado.`,
    estado: { etapa: 5 },
  },
  { linha: 6, texto: String.raw`Desvio padrão: a raiz devolve a unidade original. $s \approx 9{,}49$: a distância típica até a média.`, estado: { etapa: 6 } },
  {
    linha: 7,
    texto: String.raw`O CV compara o desvio com a média: o desvio padrão é 17,9% da média. Serve para comparar a regularidade de conjuntos diferentes: menor CV, mais regular.`,
    estado: { etapa: 7 },
  },
]

const MIN = 36
const MAX = 74
const px = (x: number) => ((x - MIN) / (MAX - MIN)) * 100

function Desenho({ estado }: { estado: Estado }) {
  const { etapa } = estado
  return (
    <div className="space-y-4">
      {/* reta com os pontos, a média e os desvios */}
      <div className="relative h-24 rounded-xl bg-fundo" aria-hidden>
        <div className="absolute inset-x-3 top-1/2 h-px bg-borda" />
        <div className="absolute inset-y-2 w-0.5 bg-destaque" style={{ left: `${px(MEDIA)}%` }} />
        <span className="absolute top-0.5 -translate-x-1/2 font-mono text-xs text-destaque" style={{ left: `${px(MEDIA)}%` }}>
          x̄ = 53
        </span>
        {DADOS.map((x, i) => {
          const d = DESVIOS[i]
          const esq = Math.min(px(x), px(MEDIA))
          const larg = Math.abs(px(x) - px(MEDIA))
          return (
            <div key={i}>
              {etapa >= 1 && (
                <div
                  className={`absolute h-1 rounded ${d < 0 ? 'bg-rose-400' : 'bg-emerald-500'}`}
                  style={{ left: `${esq}%`, width: `${larg}%`, top: `${30 + i * 6}%` }}
                />
              )}
              <div className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-texto" style={{ left: `${px(x)}%` }} />
              <span className="absolute bottom-0.5 -translate-x-1/2 font-mono text-[0.7rem] text-suave" style={{ left: `${px(x)}%` }}>
                {x}
              </span>
            </div>
          )
        })}
      </div>

      {/* tabela de desvios e quadrados */}
      {etapa >= 1 && (
        <div className="overflow-x-auto">
          <table className="w-full text-center font-mono text-sm">
            <tbody>
              <tr>
                <th className="pr-2 text-left font-medium text-suave">xᵢ − x̄</th>
                {DESVIOS.map((d, i) => (
                  <td key={i} className={d < 0 ? 'text-rose-600 escuro:text-rose-300' : 'text-emerald-700 escuro:text-emerald-300'}>
                    {d}
                  </td>
                ))}
                <td className={`font-bold ${etapa >= 2 ? 'text-destaque' : 'text-transparent'}`}>Σ = 0</td>
              </tr>
              {etapa >= 3 && (
                <tr>
                  <th className="pr-2 text-left font-medium text-suave">(xᵢ − x̄)²</th>
                  {DESVIOS.map((d, i) => (
                    <td key={i} className="text-texto">
                      {d * d}
                    </td>
                  ))}
                  <td className={`font-bold ${etapa >= 4 ? 'text-destaque' : 'text-transparent'}`}>Σ = 630</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {etapa >= 5 && (
        <div className="grid grid-cols-3 gap-2">
          <Caixa titulo="variância" destaque={etapa === 5}>
            s² = 90
          </Caixa>
          {etapa >= 6 && (
            <Caixa titulo="desvio padrão" destaque={etapa === 6}>
              s ≈ 9,49
            </Caixa>
          )}
          {etapa >= 7 && (
            <Caixa titulo="CV" destaque={etapa === 7}>
              ≈ 17,9%
            </Caixa>
          )}
        </div>
      )}
    </div>
  )
}

export default function VisVariancia() {
  return (
    <Visualizador
      titulo="Da média ao desvio padrão"
      descricao="Os 7 valores do exemplo da lição. Avance e veja por que a variância eleva os desvios ao quadrado."
      rotuloCodigo="Contas"
      linguagem="tex"
      codigo={CODIGO}
      passos={PASSOS}
      Estado={Desenho}
      textoMd
    />
  )
}
