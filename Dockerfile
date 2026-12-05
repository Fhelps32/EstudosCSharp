# Imagem única para hospedagem (ex.: Render): compila o front (web/) e serve junto com a API.
# Front e API na mesma origem, então o cookie de login (SameSite=Strict) funciona sem configuração extra.
# Build local, da raiz do repositório: docker build -t estudos .

# 1. Front: npm run build gera o site em ../api/wwwroot
FROM node:22-alpine AS front
WORKDIR /src/web
COPY web/package.json web/package-lock.json ./
RUN npm ci
COPY web/ ./
RUN npm run build

# 2. API, já com o front compilado em wwwroot
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS api
WORKDIR /src/api
COPY api/EstudosCSharp.Api.csproj ./
RUN dotnet restore
COPY api/ ./
COPY --from=front /src/api/wwwroot ./wwwroot
RUN dotnet publish -c Release -o /app --no-restore

# 3. Imagem final, só com o runtime
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=api /app .
# O Render manda o tráfego para a porta 10000 (o padrão da variável PORT dele)
ENV ASPNETCORE_HTTP_PORTS=10000
EXPOSE 10000
ENTRYPOINT ["dotnet", "EstudosCSharp.Api.dll"]
