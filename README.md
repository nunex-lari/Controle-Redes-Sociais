[LEIA-ME.md](https://github.com/user-attachments/files/35706854/LEIA-ME.md)
# Planejador de Instagram · Uset

Site para planejar e organizar os posts do Instagram da Uset. Tem visão geral, lista de ideias separada por mês, página de detalhe e calendário. Os dados ficam salvos no **Firebase (Firestore)**.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O site inteiro |
| `config.js` | Onde você cola a configuração do Firebase. Também guarda os dados do Supabase, usados só para copiar as ideias que já existem |
| `firestore.rules` | Regras de acesso do banco, para colar no Firebase |
| `LEIA-ME.md` | Este guia |

## Como os dados ficam salvos

- **Com o Firebase configurado:** cada alteração é salva na hora no Firestore, e todos que abrirem o site veem os mesmos dados. Se outra pessoa mudar algo, a tela atualiza sozinha. O site também guarda uma cópia no navegador.
- **Sem o Firebase (modo local):** se o `config.js` estiver vazio, tudo fica salvo só no navegador. Uma faixa amarela no topo avisa quando o site está nesse modo.
- **Backup:** em Ideias › Exportar backup, o site baixa um arquivo `.json`. Para recuperar, use Ideias › Restaurar backup. A restauração nunca apaga nada.

## Como as ideias já salvas são mantidas

Na primeira vez que o site abrir com o banco do Firebase vazio, ele junta e copia, uma única vez:

1. As ideias que estão no **Supabase** (dados do bloco `MIGRAR_DO_SUPABASE` no `config.js`).
2. As ideias guardadas no **navegador** de quem abrir o site. Se a mesma ideia (mesmo tema e mesma data) estiver nos dois lugares, vale a versão do navegador, que é a editada por último.
3. Se não houver nada em nenhum dos dois, os **12 posts iniciais** da planilha.

Um aviso no rodapé mostra quantas ideias foram copiadas e de onde vieram. Depois disso, o site usa só o Firebase. Quando a cópia der certo, você pode apagar o bloco `MIGRAR_DO_SUPABASE` do `config.js`.

Se a cópia automática não pegar tudo, abra o site antigo, exporte um backup e use Restaurar backup no site novo.

## Passo a passo

### 1. Criar o projeto no Firebase (já feito: projeto `uset-instagram`)

1. Entre em console.firebase.google.com e clique em **Criar projeto** (o Google Analytics pode ficar desligado).
2. No menu, abra **Criação › Firestore Database › Criar banco de dados**. Escolha a região `southamerica-east1 (São Paulo)` e o **modo de produção**.
3. Na aba **Regras**, apague o que estiver lá, cole o conteúdo de `firestore.rules` e clique em **Publicar**.
4. Clique na engrenagem › **Configurações do projeto**. Em **Seus apps**, clique no ícone **</>** (Web), dê um nome (por exemplo, "planejador") e clique em **Registrar app**. Não precisa ativar o Firebase Hosting.
5. O Firebase mostra um bloco `const firebaseConfig = { ... }`. Copie os seis valores.

### 2. Preencher o `config.js` (já feito)

Cole cada valor no bloco `FIREBASE`:

```js
FIREBASE: {
  apiKey: "AIza...",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto",
  storageBucket: "seu-projeto.firebasestorage.app",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
},
```

Essa configuração pode ficar visível no site, porque ela é feita para ser pública. Quem protege os dados são as regras do `firestore.rules`.

### 3. Publicar no Vercel

Troque os arquivos `index.html` e `config.js` no repositório e publique de novo. Não precisa de nenhuma variável de ambiente.

### 4. Conferir

Abra o site e veja se aparece o aviso "Dados copiados para o Firebase". No Firebase Console, em **Firestore Database › Dados**, deve existir a coleção `posts` com as ideias.

## Como usar

- **Adicionar uma ideia:** clique em **+ Nova ideia**, preencha o tema e clique em **Salvar**.
- **Marcar como postado:** abra a ideia e clique em **Marcar como postado**. Depois, cole o link do post.
- **Exportar backup:** vá em **Ideias › Exportar backup**.

## Limitações

- O site não tem login: qualquer pessoa com o link pode ver, editar e apagar as ideias. Compartilhe o link só com quem deve usar e faça backups de vez em quando.
- O plano gratuito do Firebase (Spark) cobre com folga o uso de uma equipe pequena.
- Se duas pessoas editarem a mesma ideia ao mesmo tempo, fica valendo a última que salvou.
