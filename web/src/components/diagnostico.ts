// Palpite de onde o aluno errou, quando a resposta errada não é nenhuma das armadilhas cadastradas no exercício.
// Compara o número digitado com a resposta certa e procura relações típicas de erro: n − 1 no lugar de n,
// raiz esquecida, complementar, arranjo no lugar de combinação, uma ordem só, casos sem dividir pelo total...
// Cada palpite é um texto em Markdown, escrito como hipótese ("pode ser que..."), porque é um palpite.

export interface ContextoItem {
  rotulo: string
  metodo?: string
}

const FATORIAL = [1, 1, 2, 6, 24, 120, 720, 5040]

// mesma ordem de grandeza da tolerância de correção, mas com uma folga para quem arredondou no caminho
const bate = (v: number, alvo: number) => Math.abs(v - alvo) <= Math.max(Math.abs(alvo) * 0.008, 0.0004)

const fmt = (x: number) => {
  const casas = Math.abs(x) >= 100 ? 0 : Math.abs(x) >= 1 ? 2 : 4
  return x.toLocaleString('pt-BR', { maximumFractionDigits: casas })
}

export function diagnosticar(digitado: number, porcento: boolean, certo: number, ctx: ContextoItem): string[] {
  // o rótulo do item decide o assunto; o método do exercício só entra quando o rótulo não diz nada
  const DISP = /vari[âa]ncia|desvio|\bCV\b|coeficiente de varia|dispers|σ|s\^2|s²/i
  const DESC = /m[ée]dia|mediana|quartil|decil|percentil|separatriz|sturges|amplitude|classe|ponto m[ée]dio/i
  const metodo = ctx.metodo ?? ''
  const probRotulo = /\bP\s*\(|probabilidade|chance/i.test(ctx.rotulo)
  const dispersao = !probRotulo && (DISP.test(ctx.rotulo) || (!DESC.test(ctx.rotulo) && DISP.test(metodo)))
  // média, mediana e separatrizes: aqui não cabem palpites de raiz, ordens ou casos esquecidos
  const descritiva = !probRotulo && !dispersao && (DESC.test(ctx.rotulo) || DESC.test(metodo))
  const ehProb = certo >= 0 && certo <= 1 && !dispersao && !descritiva
  const contagem = Number.isInteger(certo) && certo >= 2 && !dispersao && !descritiva
  const palpites: string[] = []

  // "18" numa resposta de probabilidade quase sempre é "18%"; "18%" num CV é 18
  let v = digitado
  if (porcento && certo <= 1) v = digitado / 100
  else if (!porcento && ehProb && digitado > 1 && digitado <= 100) v = digitado / 100

  if (certo === 0) {
    return Math.abs(v) > 0 ? ['A resposta aqui é **zero**: confira se o evento pedido pode mesmo acontecer.'] : []
  }

  // 1. sinal
  if (v < 0 && certo > 0) {
    palpites.push(
      dispersao
        ? String.raw`Deu negativo, e variância e desvio padrão nunca são negativos. Pode ser que você tenha subtraído na ordem errada: é $\frac{\sum x^2}{n} - \bar{x}^2$, e não o contrário.`
        : ehProb
          ? 'Deu negativo, e probabilidade nunca é negativa. Confira a ordem de alguma subtração (por exemplo, no complementar é $1 - p$).'
          : 'Deu negativo, o que não faz sentido aqui. Confira a ordem de alguma subtração.',
    )
  }

  // 2. probabilidade maior que 1, ou casos favoráveis sem dividir pelo total
  if (ehProb && !porcento && digitado >= 1) {
    const total = digitado / certo
    if (Number.isInteger(Math.round(digitado)) && bate(digitado, Math.round(digitado)) && Math.round(total) > digitado && bate(total, Math.round(total)))
      palpites.push(
        `Parece que você deu o **número de casos favoráveis** (${fmt(digitado)}) e não dividiu pelo total de casos possíveis (${fmt(Math.round(total))}). Probabilidade é favoráveis ÷ possíveis.`,
      )
    else if (digitado > 100)
      palpites.push('Probabilidade nunca passa de 1 (100%). Pode ser que você tenha contado casos e esquecido de dividir pelo total, ou somado probabilidades que deveriam ser multiplicadas.')
  }

  // 3. complementar
  if (ehProb && Math.abs(certo - 0.5) > 0.01 && bate(v, 1 - certo))
    palpites.push('Seu valor é exatamente o **complementar** da resposta ($1 - p$). Pode ser que você tenha calculado o evento contrário do que foi pedido (ou feito $1 - p$ sem precisar).')

  // 4. n − 1 no lugar de n (variância e desvio padrão)
  if (dispersao && v > certo) {
    const r = v / certo
    for (let n = 2; n <= 80; n++) {
      const fator = n / (n - 1)
      if (Math.abs(r - fator) <= fator * 0.0015 || Math.abs(r - Math.sqrt(fator)) <= fator * 0.0015) {
        palpites.push(
          `Pode ser que você tenha dividido por $n - 1 = ${n - 1}$ em vez de $n = ${n}$. Esse é o jeito da calculadora e do Excel (variância amostral); o professor divide por $n$.`,
        )
        break
      }
    }
  }

  // 5. raiz esquecida ou a mais
  if (!descritiva && certo > 0 && Math.abs(certo - 1) > 0.05) {
    if (bate(v, certo * certo))
      palpites.push(
        dispersao
          ? 'Seu valor é o **quadrado** da resposta. Pode ser que você tenha parado na variância ($s^2$) e esquecido de tirar a raiz para chegar ao desvio padrão.'
          : 'Seu valor é o **quadrado** da resposta: pode ser que tenha faltado tirar uma raiz quadrada, ou que algo tenha sido elevado ao quadrado uma vez a mais.',
      )
    else if (bate(v, Math.sqrt(certo)))
      palpites.push(
        dispersao
          ? 'Seu valor é a **raiz** da resposta. A variância não leva raiz: a raiz é o passo seguinte, que dá o desvio padrão.'
          : 'Seu valor é a **raiz quadrada** da resposta: pode ser que você tenha tirado uma raiz a mais.',
      )
  }

  // 6. escala da porcentagem
  const emPorcento = /%|\bCV\b|porcent/i.test(ctx.rotulo)
  if (emPorcento && bate(v, certo / 100)) palpites.push('Seu número está **100 vezes menor**: faltou multiplicar por 100 (a resposta é em %).')
  else if (emPorcento && bate(v, certo * 100) && certo > 1) palpites.push('Seu número está **100 vezes maior**: confira a escala da porcentagem.')

  // 7. divisão invertida
  if (Math.abs(certo - 1) > 0.05 && bate(v, 1 / certo))
    palpites.push('Seu valor é o **inverso** da resposta. Pode ser que você tenha invertido uma divisão (o que ia em cima foi para baixo).')

  // 8. ordem: arranjo × combinação, ordens esquecidas ou contadas a mais (só em probabilidade e contagem)
  if (v > 0 && (ehProb || contagem)) {
    const r = v / certo
    let achou = false
    for (let p = 3; p <= 7 && !achou; p++) {
      if (contagem && bate(r, FATORIAL[p])) {
        palpites.push(
          `Seu valor é a resposta multiplicada por $${p}! = ${FATORIAL[p]}$. Pode ser que você tenha usado **arranjo** (a ordem importa) onde a ordem não importa: a **combinação** divide por $${p}!$ as ordens de um mesmo grupo de ${p}.`,
        )
        achou = true
      } else if (contagem && bate(1 / r, FATORIAL[p])) {
        palpites.push(
          `Seu valor é a resposta dividida por $${p}! = ${FATORIAL[p]}$. Pode ser que você tenha usado **combinação** onde a ordem importa (cargos, posições, códigos): aí é **arranjo**, que não divide por $${p}!$.`,
        )
        achou = true
      }
    }
    if (!achou) {
      for (const k of [2, 3, 4, 5, 6]) {
        if (bate(1 / r, k)) {
          palpites.push(
            ehProb
              ? `Seu valor é a resposta dividida por ${k}. Pode ser que você tenha considerado **uma ordem (ou posição) só**: quando o pedido é "em qualquer ordem" ou "exatamente ${k === 2 ? 'um' : 'alguns'}", cada ordem possível é um caso, e as ${k} precisam ser somadas.`
              : `Seu valor é a resposta dividida por ${k}: pode ser que tenha faltado contar ${k} casos (ordens, posições ou escolhas) que são diferentes entre si.`,
          )
          break
        }
        if (bate(r, k)) {
          palpites.push(
            ehProb
              ? `Seu valor é ${k} vezes a resposta. Pode ser que você tenha contado ordens a mais, ou **somado** probabilidades que se sobrepõem (na união, a interseção se desconta uma vez).`
              : `Seu valor é ${k} vezes a resposta: pode ser que você tenha contado a mesma coisa ${k} vezes (por exemplo, ordens diferentes de um mesmo grupo).`,
          )
          break
        }
      }
    }
  }

  // 9. quase certo: método certo, arredondamento no caminho
  if (palpites.length === 0 && Math.abs(v - certo) <= Math.abs(certo) * 0.06)
    palpites.push(
      'Você chegou **muito perto**: o método parece certo. A diferença deve ser de arredondamento numa etapa intermediária. Refaça guardando mais casas decimais (ou frações) e arredonde só no fim.',
    )

  return palpites.slice(0, 2)
}

