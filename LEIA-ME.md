# Planejador de Instagram · Uset

Site para planejar e organizar os posts do Instagram da Uset. Tem visão geral, lista de ideias, página de detalhe e calendário. Ele já vem com os 12 posts de janeiro de 2027 da planilha, todos com status "Ideia".

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O site inteiro |
| `config.js` | Onde você cola a URL e a chave do Supabase |
| `supabase-setup.sql` | Cria a tabela no Supabase, libera o acesso sem login e cadastra os 12 posts iniciais |
| `LEIA-ME.md` | Este guia |

## Como os dados ficam salvos

- **Com o Supabase configurado:** cada alteração (criar, editar, duplicar, apagar ou marcar como postado) é salva na hora no banco do Supabase. Todos que abrirem o site veem os mesmos dados. O aviso "Tudo salvo", no rodapé, confirma o salvamento. O site também guarda uma cópia no navegador, caso a internet caia na hora de carregar.
- **Sem o Supabase (modo local):** se o `config.js` estiver vazio, o site salva tudo só no navegador que você está usando. Nesse modo, os dados não aparecem em outro computador ou celular e se perdem se você limpar os dados do navegador. Uma faixa amarela no topo avisa quando o site está em modo local.
- **Backup:** em Ideias › Exportar backup, o site baixa um arquivo `.json` com tudo. Para recuperar, use Ideias › Restaurar backup. A restauração nunca apaga nada: só atualiza e acrescenta. Já "Exportar .csv" baixa uma planilha para abrir no Excel.

## Passo a passo para colocar no ar

### 1. Configurar o Supabase (cerca de 5 minutos)

1. Entre em supabase.com e crie um projeto novo (ou use um que já exista).
2. Vá em **SQL Editor › New query**, cole todo o conteúdo de `supabase-setup.sql` e clique em **Run**.
3. Vá em **Project Settings › API** e copie a **Project URL** e a chave **publishable** (ou **anon public**).

### 2. Preencher o `config.js`

Abra o `config.js` num editor de texto e cole os dois valores:

```js
window.USET_CONFIG = {
  SUPABASE_URL: "https://SEU-PROJETO.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOi..."
};
```

Use só a chave **publishable** (ou **anon public**). A chave `service_role` não pode ir neste arquivo, porque ela fica visível para quem abrir o site.

### 3. Publicar

O site é estático, então funciona em qualquer hospedagem gratuita. As formas mais simples:

- **Netlify Drop:** entre em app.netlify.com/drop e arraste a pasta inteira. O endereço sai na hora.
- **Vercel ou GitHub Pages:** suba a pasta como um repositório e publique.
- **Hospedagem da Uset:** envie os três arquivos (`index.html`, `config.js` e o `.sql`, que é opcional) para uma pasta do servidor.

## Como usar

- **Adicionar uma ideia:** clique em **+ Nova ideia**, no topo de qualquer página, preencha o tema (o único campo obrigatório) e clique em **Salvar**.
- **Marcar como postado:** abra a ideia (botão **Abrir** ou **Detalhes ›**) e clique em **Marcar como postado**. A data de hoje entra como data publicada e o formulário abre para você colar o link do post.
- **Exportar backup:** vá em **Ideias › Exportar backup**.
- **Saiba +:** nos cartões da Visão Geral, mostra todas as ideias de um status.
- **Apagar:** pede um segundo clique para confirmar ("Confirmar?").

## Limitações

- O site não tem login: qualquer pessoa com o link pode ver, editar e apagar as ideias. Compartilhe o link só com quem deve usar e faça backups de vez em quando.
- O site precisa de internet para carregar a biblioteca do Supabase. Em modo local, funciona sem internet.
- Se duas pessoas editarem a mesma ideia ao mesmo tempo, fica valendo a última que salvou. A lista se atualiza sozinha quando você volta para a aba do site.
