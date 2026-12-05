---

name: novo-projeto
description: Adiciona ou substitui um trabalho do portfólio em src/content/projetos.json (cliente com publicações do Instagram), com thumbnails locais e verificação. Use quando o Victor pedir para incluir, trocar ou remover um trabalho.
---

# Adicionar ou trocar um trabalho do portfólio

Cada trabalho é um cliente, marca ou projeto com as publicações feitas para ele.

1. **Junte o material com o Victor.** Nome do cliente, links das publicações (posts `/p/` ou reels `/reel/` do
   Instagram) e, se houver, descrição do cliente, ano, resumo, créditos. Se faltar algo, deixe de fora.
   Não invente dados (títulos, legendas, contexto, clientes, créditos, métricas).

2. **Baixe as thumbnails** para `public/trabalhos/<slug>/<código>.jpg`:
   `curl -sL -A "<user agent de navegador>" -o public/trabalhos/<slug>/<código>.jpg "https://www.instagram.com/p/<código>/media/?size=l"`
   (funciona também para reels). Abra cada imagem e escreva um `alt` só com o que é visível, em pt e en.

3. **Escreva a entrada em `src/content/projetos.json`**, no formato das existentes:
   - `slug` em kebab-case, único (vira `/pt/projetos/<slug>`);
   - `titulo`: o nome como string (igual nos dois idiomas) ou `{ "pt", "en" }`;
   - `descricao` opcional `{ "pt", "en" }` (quem é o cliente, como ele informou);
   - `publicacoes`: `[{ "url": "<link>", "thumbnail": { "url": "/trabalhos/...", "alt": { "pt", "en" } } }]`.
     O formato (Reel/Post) é lido do link;
   - **vídeo local** (perfil privado ou arquivo enviado pelo cliente): comprima com ffmpeg (comando em
     `docs/decisoes.md`), salve `public/trabalhos/<slug>/video-0N.mp4` + pôster `.jpg` e cadastre
     `{ "video": "/trabalhos/...mp4", "thumbnail": { ... } }` (o `url` pode faltar quando há `video`).
     Original pesado vai para `material-bruto/` (fora do git). O preview em modal já toca os dois tipos;
   - `instagram` opcional: usuário do perfil do cliente, sem @ (aparece na ficha do detalhe);
   - opcionais: `ano`, `resumo`, `capa` (senão vale a thumbnail da 1ª publicação), `video`, `registros`, `creditos`;
   - `ehDestaque: true` para aparecer na home. A posição no array define a ordem.

4. **Mídia de outro domínio:** inclua a origem em `ORIGENS_IMAGEM` ou `ORIGENS_VIDEO` no `next.config.ts`.
   Nova pasta em `public/`: inclua em `PASTAS_PUBLICAS`.

5. **Verifique:** `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` (o build valida o JSON com Zod e
   aponta o campo inválido) e, se mudou a quantidade de trabalhos, ajuste a contagem em `e2e/portfolio.spec.ts`
   e rode `pnpm test:e2e`.

6. **Publique:** commit em português no padrão `feat: ...` e push na `main`; a Vercel publica sozinha.
   Confira a página do trabalho em produção.
