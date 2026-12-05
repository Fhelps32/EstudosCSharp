// Cada trilha é um "período" de estudo: unidades (dias, tópicos...), lições, exercícios e visualizações.
// Para criar outra, copie a pasta de uma trilha, troque o id e o conteúdo e registre aqui.
import efcore14Dias from './efcore-14-dias/index.ts'
import probestBimestre2 from './probest-bimestre-2/index.ts'

export const trilhas = [efcore14Dias, probestBimestre2]

// Trilha que o guia mostra agora
export const trilhaAtiva = probestBimestre2
