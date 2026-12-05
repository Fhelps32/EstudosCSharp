# EstudosCSharp: site de estudos em trilhas

Site de estudos com o mesmo formato do [estudos-algoritmos](https://github.com/euKauatf/estudos-algoritmos), feito em **React + Vite + TypeScript** com uma **API ASP.NET Core** para login e progresso. O conteúdo é organizado em **trilhas**; a ativa é escolhida em `web/src/trilhas/index.ts`.

## Trilha ativa: Probabilidade e Estatística (2º bimestre)

Oito tópicos, montados a partir do material do professor (Aulas 7 a 10, Exercícios de Probabilidades e a lista do bimestre):

| Módulo | Tópicos |
|---|---|
| Dispersão | 1 Tabelas, média e separatrizes · 2 Amplitude, variância, desvio padrão e CV · 3 Dispersão em tabelas de frequência |
| Probabilidade | 4 Espaço amostral e eventos · 5 Contagem · 6 Regras: complementar, soma e produto |
| Distribuições | 7 Variáveis aleatórias e valor esperado · 8 Distribuição binomial |

Cada tópico tem prioridade para a prova (fundamental, importante ou complementar), pré-requisitos, roteiro, lição com fórmulas (KaTeX) e exemplos resolvidos em 8 passos, uma visualização interativa, teste rápido, exercícios básicos, intermediários e avançados com correção automática (dicas progressivas, resolução comentada e diagnóstico dos erros comuns) e a indicação de onde o assunto está no material do professor.

Fora dos tópicos ficam a **Lista do professor** (as 47 questões, comentadas), a **Revisão final** (formulário com condições de uso, guia "qual método usar", erros comuns e erratas do material) e o **Simulado** (20 questões mistas, corrigidas na entrega). A página inicial mostra a contagem até a prova e um plano de estudo dia a dia.

## Trilha anterior: EF Core em 14 dias

Continua em `web/src/trilhas/efcore-14-dias/`: 14 dias de C#, EF Core, Clean Architecture e Web API, com as tarefas do projeto **OficinaPro**. Para voltar a ela, troque `trilhaAtiva` em `web/src/trilhas/index.ts`.

## Estrutura

```text
api/                     ASP.NET Core 10 (Minimal API) + EF Core
  Program.cs             login por cookie, rate limit, progresso, fallback para o site
  Dados/                 EstudosContext, seed de usuários, conversão do DATABASE_URL
  Endpoints/             /api/auth/* e /api/progresso/*
web/                     React 19 + Vite 6 + Tailwind 4
  src/components/         páginas e peças comuns (lição com KaTeX, exercício com correção, quiz...)
  src/trilhas/probest-bimestre-2/
    topicos/topicoNN.ts  dados de cada tópico (roteiro, quiz, exercícios, material, glossário)
    licoes/topico-NN.md  a lição de cada tópico
    visualizacoes/       uma visualização por tópico
    paginas/             lista do professor, revisão final e simulado
  src/trilhas/efcore-14-dias/
    dias/diaNN.ts        dados de cada dia (roteiro, quiz, tarefas, glossário)
    licoes/dia-NN.md     a lição de cada dia
    visualizacoes/       os "Veja funcionando"
```

## Rodando localmente

Requisitos: .NET SDK 10 e Node 20+.

```bash
cd api
dotnet run --launch-profile http
```

A API sobe em `http://localhost:5090` e cria o `estudos.db` (SQLite) na primeira execução, com os usuários de `UsuariosIniciais` do `appsettings.json`.

Em outro terminal:

```bash
cd web
npm install
npm run dev
```

O site abre no Vite e repassa `/api` para a porta 5090. As senhas iniciais estão em `SENHAS-INICIAIS.local.txt`, que fica fora do git.

### Trocar ou criar senha

```bash
cd api
dotnet run --no-launch-profile -- --hash "novaSenha"
```

Copie o hash para `UsuariosIniciais` no `appsettings.json`. O seed só cria usuários que ainda não existem: para trocar a senha de alguém, apague a linha dele no banco ou o `estudos.db` inteiro.

## Build e um só servidor

`npm run build` (na pasta `web`) gera o site em `api/wwwroot`, e a API passa a servir front e API juntos na porta 5090.

## Hospedagem

Tudo de graça e sem cartão:

- O **Render** roda um serviço só, com site e API juntos. O `Dockerfile` da raiz compila o `web/` dentro do `api/wwwroot`. Como o site e a API ficam no mesmo endereço, o cookie de login (`SameSite=Strict`) funciona sem configuração extra.
- O banco é um **PostgreSQL do Neon**, informado na variável `DATABASE_URL`. O disco do Render é apagado a cada reinício, então o SQLite não serve lá.

O `render.yaml` descreve o serviço: plano free, região Virginia e checagem de saúde em `/api/saude`.

### Publicar pela primeira vez

1. **Código no GitHub.** O Render publica a partir do repositório, então faça o commit e o push para a `main`. A sua conta do GitHub precisa ter acesso ao repositório.
2. **Banco no Neon** ([neon.com](https://neon.com), entre com o GitHub):
   1. Crie um projeto com a região **AWS US East 1 (N. Virginia)**, a mesma do Render.
   2. Em **Connect**, copie a *connection string*, que começa com `postgresql://`. Não precisa criar tabelas, porque a API cria tudo e cadastra os usuários do `appsettings.json` na primeira vez que sobe.
3. **Serviço no Render** ([render.com](https://render.com), entre com o GitHub):
   1. Vá em **New → Blueprint**, escolha este repositório e o Render lê o `render.yaml`.
   2. Quando ele pedir `DATABASE_URL`, cole a string do Neon e clique em **Apply**.
   3. O primeiro build leva de 5 a 10 minutos. O endereço sai no formato `https://estudos-probest.onrender.com`; se o nome estiver ocupado, o Render acrescenta um sufixo.
4. **Teste:** abra o endereço e entre com o seu usuário. As senhas estão em `SENHAS-INICIAIS.local.txt`.
5. **Convide os amigos:** mande para cada um, em particular, o endereço, o login e a senha dele.

### Neon na máquina local

`neon deploy` grava as conexões em `.env.local`, na raiz do repositório. O arquivo fica fora do git e fora da imagem. Quando ele existe, a API carrega esse arquivo (`api/Dados/EnvLocal.cs`) e usa o Neon, com os mesmos dados do site publicado. Sem ele, volta ao SQLite.

### Como fica no dia a dia

- **Atualizar o site:** cada push na `main` publica de novo, sozinho.
- **Primeiro acesso demora:** no plano free, o serviço dorme depois de 15 minutos sem acesso, e o primeiro acesso seguinte leva cerca de 1 minuto. O progresso de todos fica no Neon, então nada se perde quando ele dorme.
- **Opcional, para não dormir:** um ping grátis (por exemplo, no [cron-job.org](https://cron-job.org)) em `/api/saude` a cada 14 minutos. As 750 horas mensais do Render cobrem um serviço ligado o mês inteiro.
- **Trocar a senha de alguém já publicado:** gere o hash (veja "Trocar ou criar senha") e rode no **SQL Editor** do Neon:

  ```sql
  UPDATE "Usuarios" SET "SenhaHash" = 'hash' WHERE "Login" = 'login';
  ```

- **Novo amigo:** acrescente-o em `UsuariosIniciais` e faça o push. Na próxima vez que subir, a API cria quem ainda não existe.

## Adicionando ou editando uma unidade

1. Lição em `licoes/`. Títulos `##` viram o índice da lição; fórmulas entre `$...$` e `$$...$$` (KaTeX; decimal com vírgula se escreve `5{,}2`); caixas com `:::intuicao`, `:::definicao`, `:::exemplo`, `:::erro`, `:::solucao` (começa fechada), `:::atencao`, `:::dica`, `:::resumo`, `:::pratica`, `:::curso` e `:::frontend`; blocos de código aceitam um título depois da linguagem (```` ```csharp Program.cs ````).
2. Dados em `dias/diaNN.ts` ou `topicos/topicoNN.ts`, registrados no `index.ts` da pasta. Nos arquivos `.ts`, escreva as fórmulas dentro de `String.raw` (no código, `const t = String.raw`), senão a barra invertida de `\frac` ou `\vdash` vira caractere de controle. Exercícios corrigidos ficam em `exercicios`, com `armadilhas` para os erros comuns.
3. Visualização (opcional) em `visualizacoes/`, registrada em `visualizacoes/index.ts` com o número da unidade.
4. `npm run typecheck` antes de publicar.
