# Planejador de Instagram · Uset

Contexto do projeto para o Claude Code. Leia este arquivo inteiro antes de mudar qualquer coisa.

## O que é

Um site interno para planejar e organizar os posts do Instagram da **Uset**, empresa de stands modulares para eventos (feiras, congressos), com mais de 25 anos de mercado, patente de stand modular no Brasil e base ESG (iniciativa USEG: materiais reaproveitados e inclusão social). Quem usa é a equipe de marketing da Uset.

- Idioma da interface: **português do Brasil**. Todo texto visível fica em português.
- O usuário não é programador: explique as mudanças em linguagem simples e entregue as coisas prontas para publicar.

## Estado atual (dezembro de 2026)

- **Funcionando e pronto para publicar.** Hospedagem: **Vercel** (site estático, sem build e sem variáveis de ambiente).
- **Banco:** Firebase Firestore, projeto `uset-instagram`, região `southamerica-east1` (São Paulo), já criado e configurado.
- **Antes era Supabase.** A migração para o Firestore já rodou em produção em 01/12/2026 (veja "Migração").
- **Sem login, de propósito:** o usuário pediu que qualquer pessoa com o link possa ver e editar. Não acrescente login sem ele pedir.

## Arquivos

| Arquivo | Papel |
|---|---|
| `index.html` | O site inteiro: HTML, CSS e JS num arquivo só, em JS puro, sem framework e sem build |
| `config.js` | Configuração do Firebase. Carregado antes do script principal |
| `firestore.rules` | Regras de segurança do Firestore (já publicadas no console) |
| `LEIA-ME.md` | Guia para o usuário: publicar, configurar e usar |
| `README.md` | Resumo curto que aponta para o LEIA-ME, o CLAUDE.md e as referências |
| `referencias/` | Material de apoio: manual da marca, logo, PDF de referência de layout, planilha original e histórico das análises do Instagram |

Bibliotecas por CDN: Firebase compat 10.14.1 (`firebase-app-compat`, `firebase-firestore-compat`), carregado de gstatic. O supabase-js só é carregado sob demanda, durante a migração. A fonte Rajdhani vem do Google Fonts.

## Funcionalidades (não remover)

Abas no cabeçalho: **Geral · Ideias · Calendário**, mais o botão "+ Nova ideia", sempre visível.

1. **Visão Geral**
   - 4 cartões com números grandes por status, cada um com botão "Saiba +" que abre a página daquele status.
   - Filtro por mês.
   - Painel "Próximos posts".
   - Painel "Mix de objetivos" (meta 60/30/10, com uma marca na meta).
   - Painel "Precisa confirmar": ideias com observação pendente.
   - Painel "Postados recentemente".
2. **Página de status** (o "Saiba +"): número grande e lista com "Detalhes ›".
3. **Ideias**
   - Cartão de cabeçalho verde com busca e filtros (status, formato, objetivo, mês).
   - Botões Nova ideia, Exportar backup (.json), Exportar .csv (separado por `;`, com BOM, para o Excel) e Restaurar backup (só acrescenta e atualiza, nunca apaga).
   - Lista **agrupada por mês**, com o título do mês e a contagem de ideias e postados. Ideias sem data ficam no fim, em "Sem data".
   - Cada ideia tem os botões Abrir, Editar, Duplicar e Apagar. Apagar pede um segundo clique ("Confirmar?").
4. **Detalhe**
   - Título, selo de status e data planejada com botão "Remarcar".
   - Painel de conteúdo: gancho, legenda ou roteiro, observações, data publicada e link.
   - Botão grande "Marcar como postado": grava a data de hoje como data publicada e abre o formulário para colar o link.
5. **Calendário**: grade mensal com navegação e botão Hoje, legenda de cores e lista dos posts do mês.
6. **Formulário** (janela sobreposta; no celular, abre de baixo para cima): só o tema é obrigatório. O link precisa começar com `https://`.
7. **Salvamento automático** a cada alteração, com o indicador "Salvando… / Tudo salvo / Erro" no rodapé. Uma faixa vermelha mostra erros do banco. Uma faixa amarela de "Modo local" aparece só quando o `config.js` não tem Firebase.
8. **Tempo real:** `onSnapshot` atualiza a tela quando outra pessoa edita. Não re-renderiza com o formulário aberto.
9. Versões para celular e computador (breakpoint em 720px).

## Modelo de dados (coleção `posts`, id do documento = id da ideia)

```
tema (string, obrigatório) · gancho · formato · objetivo · cta · status
data_planejada (YYYY-MM-DD ou null) · data_publicada (YYYY-MM-DD ou null)
link · legenda · observacoes · updated_at (ISO)
```

Valores fixos. Preserve estes nomes, que vêm da planilha do usuário:
- **status:** `Ideia`, `Em produção`, `Pronto para postar`, `Postado`
- **formato:** `Reel`, `Carrossel`, `Story`, `Imagem`, `Outro`
- **objetivo:** `Alcance`, `Confiança`, `Venda` (meta de mix 60/30/10)
- **CTA:** uma palavra em maiúsculas (ex.: MONTAGEM, ORÇAMENTO)

Coleção `meta`, documento `app`: marca que a migração inicial já aconteceu (`iniciado_em`, `origem`).

O site também guarda uma cópia em `localStorage` (`uset_planejador_posts_v1`), que serve de reserva e de fonte para a migração.

## Migração (Supabase → Firestore)

Fica em `firstRun()`, no `index.html`, e roda **só** quando a coleção `posts` está vazia e não existe `meta/app`. Ela:

1. Lê os `posts` do Supabase com as credenciais de `MIGRAR_DO_SUPABASE`, no `config.js`.
2. Junta com a cópia do `localStorage`. Itens são considerados iguais quando têm o mesmo tema e a mesma data, ou o mesmo id; nesse caso, vale a versão local.
3. Se não houver nada nos dois, usa os 12 posts iniciais (`SEED`).
4. Grava tudo e cria `meta/app`.

**Concluída.** Em 01/12/2026 a migração rodou em produção: `meta/app` foi criado (origem "Supabase + navegador") e o Firestore ficou com as 12 ideias iniciais, sem duplicatas. Em 02/12/2026 o bloco `MIGRAR_DO_SUPABASE` foi removido do `config.js`. O código de `fromSupabase()` continua no `index.html`, mas não faz nada sem esse bloco. Se o banco ficar vazio de novo, `firstRun()` usa só o `localStorage` ou o `SEED`.

## Identidade visual

O site segue a identidade do **Painel de Produção da Uset** (outro site interno da empresa, "USET · Produção"). Os dois precisam parecer da mesma família.

- **Fonte:** Rajdhani (pesos 500 e 700). Títulos em caixa alta, verdes (`#256136`).
- **Cores:** verde Uset `#256136`, verde escuro `#1d4f2b`, verde-claro de apoio `#e6f1e8`, fundo `#f4f7f4`, cartões brancos com borda `#dfe6e0`, raio de 16px e sombra suave.
- **Cabeçalho:** faixa verde fixa no topo, com a logo branca, o grafismo inclinado do "U" no canto direito e as abas em pílula translúcida (a ativa fica branca com texto verde).
- **Botões:** o principal é verde cheio; os secundários são `#e6f1e8` com texto verde; o de apagar é vermelho `#c9372c`. Raio de 12px e altura mínima de 44px.
- **Status (selo sólido, texto branco):** Ideia `#8a948c` · Em produção `#c98e00` · Pronto para postar `#1d6fa5` · Postado `#2e8b46`.
- **Objetivos, no calendário:** Alcance `#256136` · Confiança `#0E89AE` · Venda `#E2007A`.
- **Distribuição das informações:** inspirada no PDF `referencias/DESIGN_SITE-referencia-layout.pdf` (título grande com barra vertical e descrição ao lado, cartões com números grandes, "Saiba +", páginas de detalhe).
- **Logo:** SVG inline na constante `LOGO`. A versão branca (`LOGO_W`) é gerada trocando a cor de preenchimento.

## Conteúdo de origem

Os 12 posts iniciais vieram de um calendário de janeiro de 2027 (seg/qua/sex, 7 de alcance, 4 de confiança e 1 de venda), montado a partir de análises do Instagram `@usetbrasil` e de concorrentes (`@md8cenografia`, `@umacenografia`). O histórico completo está em `referencias/historico-analises-instagram.txt`. Quatro posts têm observações de "confirmar antes de usar" (módulo reaproveitado, fatores reais do orçamento, dados de reaproveitamento e autorização do cliente para o depoimento).

## Como trabalhar neste projeto

- Mantenha tudo num arquivo só (`index.html`), sem build, a não ser que o usuário peça outra estrutura.
- Para testar localmente, rode `npx serve .` ou `python3 -m http.server` e abra no navegador. Sem Firebase no `config.js`, o site roda em modo local.
- Antes de entregar, confira: nenhum erro no console, criar e editar ideia, marcar como postado, exportar backup, recarregar a página e ver que os dados continuam, e a versão para celular.
- Não mude nomes de campos nem valores de status, formato ou objetivo sem migrar os dados que já existem no Firestore.
- Se mudar as regras do Firestore, atualize o `firestore.rules` e avise o usuário para publicá-las no console.
- Ao terminar uma mudança, diga ao usuário quais arquivos trocar no Vercel (normalmente só o `index.html`).

## Ideias que o usuário pode pedir depois (não implementadas)

- Login, se um dia não quiser mais o acesso aberto.
- Modo escuro (o Painel de Produção tem).
- Importar ideias de uma planilha .xlsx.
