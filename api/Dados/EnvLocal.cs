namespace EstudosCSharp.Api.Dados;

// Localmente, as conexões do Neon ficam em .env.local, na raiz do repositório (gerado por "neon deploy" e fora do git).
// O .NET não lê arquivos .env sozinho: aqui as linhas CHAVE=valor viram variáveis de ambiente antes de a API subir.
// Uma variável que já existe tem prioridade. Hospedado, o Render define DATABASE_URL e este arquivo nem existe na imagem.
public static class EnvLocal
{
    public static void Carregar()
    {
        var atual = Directory.GetCurrentDirectory();
        foreach (var pasta in new[] { atual, Path.Combine(atual, "..") })
        {
            var arquivo = Path.Combine(pasta, ".env.local");
            if (!File.Exists(arquivo))
                continue;

            foreach (var bruta in File.ReadAllLines(arquivo))
            {
                var linha = bruta.Trim();
                if (linha.Length == 0 || linha.StartsWith('#'))
                    continue;
                if (linha.StartsWith("export "))
                    linha = linha[7..].TrimStart();

                var igual = linha.IndexOf('=');
                if (igual <= 0)
                    continue;

                var chave = linha[..igual].Trim();
                var valor = linha[(igual + 1)..].Trim().Trim('"', '\'');
                if (Environment.GetEnvironmentVariable(chave) is null)
                    Environment.SetEnvironmentVariable(chave, valor);
            }
            return;
        }
    }
}
