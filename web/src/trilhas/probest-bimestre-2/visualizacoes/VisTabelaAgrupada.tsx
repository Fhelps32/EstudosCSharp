import Visualizador, { Caixa, type Passo } from '../../../components/visualizacao/Visualizador.tsx'

// Alturas da lição do Tópico 3 (as mesmas do Tópico 1)
const LIM = [150, 154, 158, 162, 166, 170, 174]
const F = [4, 9, 11, 8, 5, 3]
const X = F.map((_, i) => (LIM[i] + LIM[i + 1]) / 2)

const COLUNAS = [
  { titulo: 'xᵢ', valores: X, total: '' },
  { titulo: 'xᵢ·fᵢ', valores: X.map((x, i) => x * F[i]), total: '6440' },
  { titulo: 'xᵢ²', valores: X.map((x) => x * x), total: '' },
  { titulo: 'fᵢ·xᵢ²', valores: X.map((x, i) => F[i] * x * x), total: '1038080' },
]

const CODIGO = [
  String.raw`x_i = \frac{l_i + L_i}{2}`,
  String.raw`x_i \cdot f_i \;\Rightarrow\; \sum x_i f_i = 6440`,
  String.raw`x_i^2`,
  String.raw`f_i \cdot x_i^2 \;\Rightarrow\; \sum f_i x_i^2 = 1\,038\,080`,
  String.raw`\bar{x} = \frac{6440}{40} = 161`,
  String.raw`s^2 = \frac{1\,038\,080}{40} - 161^2 = 25\,952 - 25\,921 = 31`,
  String.raw`s = \sqrt{31} \approx 5{,}568`,
  String.raw`CV = \frac{5{,}568}{161} \times 100 \approx 3{,}46\%`,
].join('\n')

interface Estado {
  colunas: number // quantas colunas calculadas já aparecem
  resultado: number // 0 nenhum, 1 média, 2 variância, 3 desvio, 4 CV
}

const PASSOS: Passo<Estado>[] = [
  { linha: 0, texto: String.raw`Com classes, cada classe é representada pelo seu **ponto médio** $x_i$. Ex.: $\frac{150 + 154}{2} = 152$.`, estado: { colunas: 1, resultado: 0 } },
  { linha: 1, texto: String.raw`Multiplique cada ponto médio pela frequência e some: $\sum x_i f_i = 6440$. É a soma de todas as 40 alturas (aproximada).`, estado: { colunas: 2, resultado: 0 } },
  { linha: 2, texto: String.raw`Eleve **cada** ponto médio ao quadrado. Não é $(x_i f_i)^2$: o quadrado é só do $x_i$.`, estado: { colunas: 3, resultado: 0 } },
  { linha: 3, texto: String.raw`Multiplique pelo $f_i$ e some: $\sum f_i x_i^2 = 1\,038\,080$. Agora você tem as três somas de que precisa.`, estado: { colunas: 4, resultado: 0 } },
  { linha: 4, texto: String.raw`Média: $\bar{x} = 161$ cm.`, estado: { colunas: 4, resultado: 1 } },
  { linha: 5, texto: String.raw`Variância pela fórmula do professor: média dos quadrados menos o quadrado da média. Os números são grandes; não arredonde no meio.`, estado: { colunas: 4, resultado: 2 } },
  { linha: 6, texto: String.raw`Desvio padrão: $s \approx 5{,}57$ cm.`, estado: { colunas: 4, resultado: 3 } },
  { linha: 7, texto: String.raw`CV de 3,46%: as alturas variam pouco em relação à média.`, estado: { colunas: 4, resultado: 4 } },
]

function Tabela({ estado }: { estado: Estado }) {
  const { colunas, resultado } = estado
  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full text-right font-mono text-sm">
          <thead>
            <tr className="border-b border-borda text-suave">
              <th className="py-1.5 pr-3 text-left font-medium">Classe</th>
              <th className="py-1.5 pr-3 font-medium">fᵢ</th>
              {COLUNAS.map((c, j) => (
                <th key={c.titulo} className={`py-1.5 pr-3 font-medium ${j === colunas - 1 && resultado === 0 ? 'text-destaque' : ''}`}>
                  {j < colunas ? c.titulo : ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {F.map((f, i) => (
              <tr key={i} className="border-b border-borda/50">
                <td className="py-1 pr-3 text-left text-texto">
                  {LIM[i]} ⊢ {LIM[i + 1]}
                </td>
                <td className="py-1 pr-3 text-texto">{f}</td>
                {COLUNAS.map((c, j) => (
                  <td key={c.titulo} className={`py-1 pr-3 transition-colors ${j === colunas - 1 && resultado === 0 ? 'text-destaque' : 'text-texto'}`}>
                    {j < colunas ? c.valores[i] : ''}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="font-bold">
              <td className="py-1.5 pr-3 text-left text-suave">Σ</td>
              <td className="py-1.5 pr-3 text-texto">40</td>
              {COLUNAS.map((c, j) => (
                <td key={c.titulo} className="py-1.5 pr-3 text-destaque">
                  {j < colunas ? c.total : ''}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      {resultado > 0 && (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Caixa titulo="média" destaque={resultado === 1}>
            161 cm
          </Caixa>
          {resultado >= 2 && (
            <Caixa titulo="variância" destaque={resultado === 2}>
              31 cm²
            </Caixa>
          )}
          {resultado >= 3 && (
            <Caixa titulo="desvio padrão" destaque={resultado === 3}>
              ≈ 5,57 cm
            </Caixa>
          )}
          {resultado >= 4 && (
            <Caixa titulo="CV" destaque={resultado === 4}>
              ≈ 3,46%
            </Caixa>
          )}
        </div>
      )}
    </div>
  )
}

export default function VisTabelaAgrupada() {
  return (
    <Visualizador
      titulo="Montando a tabela de dados agrupados"
      descricao="As alturas da lição, coluna por coluna, até a variância, o desvio padrão e o CV."
      rotuloCodigo="Contas"
      linguagem="tex"
      codigo={CODIGO}
      passos={PASSOS}
      Estado={Tabela}
      textoMd
    />
  )
}
