# Decisões registradas

Complementa a [arquitetura](./arquitetura.md). Cada item diz o que foi decidido, por quê e onde está no código.

## Internacionalização (pt-BR e en)

- **Rotas com prefixo de idioma:** `/pt/...` e `/en/...`, no segmento dinâmico `app/[locale]`, que é o layout raiz
  (o `<html lang>` muda por idioma). Os dois idiomas são gerados no build (`generateStaticParams`, `dynamicParams = false`).
- **Sem `proxy.ts`:** a raiz e qualquer caminho sem idioma são redirecionados para `/pt` por `redirects()` no
  `next.config.ts`. Detecção por `Accept-Language` não foi feita porque o idioma padrão do site é sempre pt-BR.
- **Textos de interface** ficam em `src/common/i18n/dicionarios/<idioma>.dicionario.ts`, tipados por `IDicionario`.
  Um teste garante que os dois idiomas têm as mesmas chaves. Isso substitui, para este projeto, a regra
  "textos escritos direto no componente" da arquitetura (que pedia uma spec própria para mais de um idioma).
- **Conteúdo editorial** (projetos, bio, serviços) fica em `src/content/*.json` com os campos `{ "pt": ..., "en": ... }`.
  Os services de `api/resources/*/server` validam com Zod e devolvem o model já no idioma pedido.
- **SEO:** cada página gera canonical, `hreflang` (pt-BR, en, x-default) e Open Graph localizado
  (`common/utils/metadados.util.ts`); o `sitemap.xml` lista as duas versões de cada página com alternates.
- O seletor usa as siglas PT e EN (sem bandeiras), preserva a página atual e não toca no tema.

## Tema (claro e escuro)

- A arquitetura previa ler o cookie do tema no `app/layout.tsx`. Isso tornaria todas as páginas dinâmicas e não
  permitiria seguir o tema do sistema na primeira visita sem flash. Seguindo o guia
  "Preventing flash before hydration" da documentação do Next 16, o cookie é lido por um script inline no `<head>`
  (`SCRIPT_ESQUEMA_COR`, em `infrastructure/tema/esquema-cor.ts`), que aplica a classe `dark` antes da primeira pintura.
- Sem escolha salva, vale o tema do sistema; sem preferência do sistema, o escuro (tema de referência da marca).
- A troca acontece no navegador (`aplicarEsquemaCor`) e grava o cookie `portfolio.esquema-cor`. A server action
  `definirEsquemaCor` não foi criada: ela faria uma ida ao servidor sem ganho, já que o servidor não lê o cookie.
- `SincronizadorTema` reaplica a preferência quando o React recria o layout raiz (troca de idioma).
- Os controles de tema e idioma ficam no módulo `preferencias` e entram no `CabecalhoSite` por slot (`acoes`),
  porque `common` não pode importar `infrastructure`.

## Interface

- Componentes `ui/button.tsx` e `ui/sheet.tsx` seguem o estilo `base-nova` do shadcn. Foram escritos sem o CLI
  porque o ambiente de criação não alcançava o registro do shadcn; podem ser regerados com
  `pnpm dlx shadcn@latest add button sheet`.
- Tipografia: Archivo variável (eixo de largura) servida localmente por `next/font/local` a partir de
  `@fontsource-variable/archivo`. Corpo em largura normal; títulos expandidos (`titulo-cinema`, `titulo-secao`).
- Sem formulário de contato: os canais (WhatsApp, telefone, Instagram e, quando houver, e-mail) são links diretos. Assim não há backend,
  segredo nem proteção contra spam a manter. `react-hook-form`, `@hookform/resolvers`, `date-fns` e
  `@tanstack/react-query` não foram instalados por não haver uso.
- Vídeos usam um player sob demanda: a capa aparece primeiro e o iframe (YouTube sem cookies ou Vimeo com `dnt`)
  só carrega no clique.
- A seção de clientes e depoimentos só aparece quando houver itens em `src/content/perfil.json`.

## Trabalhos = clientes com publicações do Instagram

- O material real do Matheus são publicações no Instagram agrupadas por cliente. Cada **cliente** virou um item de
  `src/content/projetos.json` (mantém a rota `/[locale]/projetos/[slug]`, o sitemap e a navegação anterior/próximo).
- Só `slug`, `titulo` e `publicacoes` são obrigatórios. Ano, resumo, capa, vídeo, frames e créditos são opcionais e
  só aparecem quando cadastrados: nada sobre os trabalhos é inventado. As categorias antigas (curta, videoclipe...)
  saíram junto com a lista de serviços substituída.
- O formato (Reel ou Post) é lido do link (`/reel/` ou `/p/`) em `common/utils/publicacao.util.ts`; não é digitado.
- **Preview em modal (substitui "sem embed"):** cada frame é um botão que abre a prévia no próprio site
  (`FramePublicacao` + `PreviewPublicacao`, em `modules/projeto/components`, sobre o `ui/dialog.tsx` do Base UI). O
  conteúdo só monta quando o modal abre e segue esta ordem: (1) o arquivo do vídeo (`video`), com controles nativos;
  (2) o embed oficial do Instagram (`https://www.instagram.com/{p|reel}/<código>/embed/`, gerado no mapper por
  `criarUrlIncorporacaoInstagram`), sem o script `embed.js`; (3) a capa com o aviso "prévia indisponível". O link
  "Abrir no Instagram" fica sempre no rodapé, como saída para post privado ou que o Instagram não deixe incorporar.
  A CSP libera `https://www.instagram.com` em `frame-src` (`ORIGENS_INCORPORACAO` no `next.config.ts`). Nada é
  carregado do Instagram antes do clique. Fechar (botão, Esc, clique fora) desmonta o player e devolve o foco ao frame.
- **Vídeos locais (perfil privado):** uma publicação pode não ter `url` quando houver `video` (o schema exige um dos
  dois). O formato vira "Vídeo". Hoje é o caso do IJMELC, cujo perfil é privado: os 3 vídeos enviados em 4K HEVC
  (~945 MB) foram convertidos com ffmpeg para H.264 720×1280, CRF 26, `faststart`, AAC 128k (42, 26 e 8 MB) e
  ficam em `public/trabalhos/ijmelc/video-0N.mp4`, com pôster `video-0N.jpg` (frame de 2 s). Os originais ficam em
  `material-bruto/`, fora do git (o GitHub recusa arquivos acima de 100 MB). Comando usado:
  `ffmpeg -i <original> -vf "scale=720:-2,format=yuv420p" -c:v libx264 -crf 26 -preset slow -movflags +faststart -c:a aac -b:a 128k <saida>.mp4`.
- **Perfil do cliente:** o trabalho aceita `instagram` (usuário, sem @); a ficha do detalhe mostra o link.
- **Thumbnails locais:** os frames foram baixados das publicações e ficam em `public/trabalhos/<slug>/<código>.jpg`
  (URLs do CDN do Instagram expiram). `imagemConteudoSchema` aceita caminhos de `public/` além de URLs absolutas.
  Pastas de `public/` precisam constar em `PASTAS_PUBLICAS` no `next.config.ts`, senão o redirecionamento de idioma
  as captura.
- **Destaques da seção Trabalhos:** só os trabalhos com `ehDestaque: true` aparecem de cara (hoje Dr. Felipe Bayma,
  Dra. Isadora França Neves e Engenheiro Ragi); o restante fica atrás do botão "Ver mais trabalhos (n)"
  (`trabalhos-expansiveis.component.tsx`). O conteúdo escondido já vem no HTML (buscadores o leem); ao abrir, o foco
  vai para o primeiro trabalho revelado. Sem nenhum destaque marcado, todos aparecem e não há botão.
- A mídia é vertical (9:16), então a home trocou a composição de 6 posições em formatos de cinema por uma linha por
  cliente com os frames lado a lado (`LinhaTrabalho`). Cada frame é um link próprio para o post, com animação só dele.

## Hero: cartela + tríptico (redesign de dezembro de 2026)

- **Por que mudou:** o hero anterior (imagem 3:4 cortada à esquerda e texto à direita) limitava o título a 3,5rem e
  mostrava só 1 dos 3 `hero.destaques`. Toda a mídia disponível é vertical (9:16), e os 3 MP4 locais (IJMELC) são
  720×1280, com áudio e 8 a 42 MB. Por isso **nenhum vídeo entra no hero** e não há banner horizontal.
- **Cartela:** "nome · especialidade" e, abaixo, o título (`hero.linhasTitulo`) em largura total. A fonte acompanha
  a largura (`cqw`): a linha mais longa mede ~12,5× o tamanho da fonte, então a fonte é `clamp(1.25rem, 7.4cqw, 6rem)`
  e nenhuma linha quebra de 320 px para cima. Se o texto mudar, refaça essa conta. Uma linha fina fecha a cartela.
- **Tríptico:** os 3 itens de `perfil.json → hero.destaques` (Isadora, Bayma, Ritmo de Rua) em frames 9:16 sem
  corte, escalonados como uma tira de filme. Cada um tem a legenda "Trabalho para <cliente>" e leva ao trabalho. Os
  frames ficam num `div` de `figure`s, não numa lista: a lista do hero é a dos clientes. Só o 1º frame é
  pré-carregado (LCP). No celular o tríptico vem logo depois do título, antes do texto.
- Ao lado ficam a linha de apoio (`hero.subtitulo`), "Pedir orçamento" (WhatsApp), "Ver trabalhos" e os clientes como
  links, em tipografia de créditos.
- **Vídeo:** se o 1º destaque ganhar `video`, só ele toca, mudo, em loop e com pausa (`video-hero.component.tsx`). Os
  outros frames mostram sempre a imagem, para nunca haver dois vídeos tocando juntos. O ideal, quando houver material,
  continua sendo um showreel de 30 a 60 s ou uma foto de bastidor.
- Títulos dos clientes com o nome completo informado (ex.: "Dr. Felipe Bayma", "Janaína Moura Bayma"). Os slugs
  antigos (`bayma-advocacia`, `janyana-bayma`) ficaram para não quebrar links já publicados.
- Referências usadas para os princípios, sem copiar layout: thibaud.film (ofício em uma linha, índice de trabalhos),
  eringwesley.com (contador "01 / 06", números tabulares), bisous-production.com (grade rígida, paleta restrita) e
  jasonbergh.com (tira de filme, "hero the work").

## Ordem da home e apresentação dos trabalhos

- A ordem passou a ser Hero → Trabalhos → Sobre → Serviços → Depoimentos → Como funciona → Contato, e o menu segue
  essa ordem. O trabalho é o protagonista, e o "Ver trabalhos" do hero já apontava para lá.
- Uma linha com mais de 4 publicações mostra 3 frames e um bloco "+N" que leva ao trabalho. A seção não tem texto
  auxiliar ao lado do título (removido a pedido do Victor): a origem no Instagram aparece no modal ("Abrir no
  Instagram") e em "Onde assistir", no detalhe.

## Detalhe do trabalho: ficha fixa + frames

- No cabeçalho ficam "Todos os trabalhos", o contador da posição na série ("02 / 11"; para leitores de tela,
  "Trabalho 2 de 11"), o título e a descrição.
- Abaixo, a coluna da esquerda acompanha o scroll (`md:sticky`) com o resumo, a ficha em coluna e "Onde assistir". O
  texto de "Onde assistir" vem de `classificarOrigem` (`onde-assistir.util.ts`): Instagram, no site (MP4 local) ou
  misto. No caso misto, cada frame também mostra a sua origem.
- Os frames usam 2 colunas com 2 ou 4 publicações e 3 colunas nos outros casos, com a coluna do meio (ou a par)
  deslocada por `translate`, para não sobrar frame órfão. Nenhum projeto tem capa ou vídeo horizontal, por isso não
  há player vazio: o `ReprodutorVideo` só aparece com `video` e `capa`.

## Depoimentos ("Quem já trabalhou comigo diz")

- A seção fica abaixo de Serviços (`secao-depoimentos.component.tsx`) e mostra as estrelas (1 a 5), a fala e, embaixo,
  a foto (ou as iniciais), o nome, a função e o projeto (com link quando houver `slugProjeto`).
- Os depoimentos são **reais**, enviados pelo Victor em 07/12/2026: Lucas Martins, Mariana Costa e Beatriz Almeida,
  todos com 5 estrelas. Vieram só nome e texto: sem foto (aparecem as iniciais), função ou projeto. A versão em inglês
  é tradução nossa. Os mocks de antes (nomes fictícios e rostos gerados por IA) saíram, com as fotos `exemplo-*`.
- O mecanismo de exemplo continua: `ehExemplo: true` + `filtrarExemplos` (`api/_core/conteudo.util.ts`), com
  `envServidor.EXIBIR_EXEMPLOS` (`pnpm dev` e prévias da Vercel), mostra um mock só fora de produção. Nunca marque um
  depoimento real assim, nem use nome de cliente real num exemplo. Um depoimento inventado no ar seria avaliação falsa.
- Foto, função ou projeto (`slugProjeto` vira link) entram quando o Matheus mandar, com autorização; fotos em
  `public/depoimentos/` (já em `PASTAS_PUBLICAS`).

## Conteúdo provisório

- **"Como funciona"** (5 etapas: briefing, planejamento, produção, pós-produção, entrega, em `perfil.json → processo`)
  voltou a pedido do Victor, com o texto do modelo original. **Confirmar com o Matheus** os compromissos que ela cita
  (por exemplo, "duas rodadas de ajustes" e "equipe enxuta"). Com a lista vazia, a seção some.

- **Sem resumos nos trabalhos (removidos em dezembro de 2026, a pedido do Victor):** os `resumo` de
  `projetos.json` tinham sido escritos a partir das imagens, sem aval do Matheus, e saíram todos. O campo continua
  opcional no schema: sem ele, a linha da home e a coluna do detalhe não mostram o parágrafo, e a descrição de SEO
  usa quem é o cliente e quantas publicações há. O texto antigo está no histórico do git (inclusive o da Dra.
  Isadora, o único que veio dela). Quando o Matheus mandar os textos, basta preencher `resumo` com `{ "pt", "en" }`.
- **Datas são fictícias** nos 7 primeiros trabalhos (`data` em `projetos.json`), pedidas pelo Victor só para compor o
  layout; os 4 trabalhos novos não têm data. Substituir pelas datas reais.

A foto do Sobre já é real: `public/sobre/matheus.jpg` é um recorte do tronco para cima (752×940, 4:5) do original
em `material-bruto/matheus.png`. O nome, o Sobre, os serviços, os trabalhos e o contato já são do Matheus dos Santos Lucas. Ainda faltam:

- E-mail profissional (o campo `contatos.email` é opcional e o canal some sem ele).
- Frame ou vídeo horizontal para o hero, logo.
- Foto, função e projeto de quem deu cada depoimento (opcionais).
- Ano, resumo e créditos de cada trabalho, se ele quiser exibir.
- Ao adicionar mídia de outro domínio, inclua a origem em `ORIGENS_IMAGEM` / `ORIGENS_VIDEO` no `next.config.ts`
  (CSP e `images.remotePatterns`).
