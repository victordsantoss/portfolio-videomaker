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

## Hero: imagem + texto direto

- Duas colunas: à esquerda, uma imagem grande de um trabalho real (o 1º item de `perfil.json → hero.destaques`; a ordem
  é Isadora, Bayma, Ritmo de Rua e só o 1º aparece) com legenda e link para o trabalho; à direita, a frase direta (`hero.linhasTitulo`, tirada do texto
  do Sobre), a linha de apoio (`hero.subtitulo`), o botão "Pedir orçamento" (abre o WhatsApp) e os clientes como links.
  Acima da frase, "nome · especialidade", para o visitante saber de cara quem é o profissional; a legenda da imagem
  diz "Trabalho para <cliente>", para não parecer que o site é do cliente. No celular a imagem vem primeiro.
- O ideal, quando houver material: um showreel de 30–60 s no quadro do hero ou uma foto de bastidor do Matheus.
- O título acompanha a largura da coluna (`cqw`): a linha mais longa mede ~12,9× o tamanho da fonte, então a fonte é
  `clamp(1.25rem, 7.5cqw, 3.5rem)` e nenhuma linha quebra de 320 px para cima. Se o texto mudar, refaça essa conta.
- **Vídeo:** quando a publicação em destaque ganhar `video` (MP4 em `public/destaques/`), ele toca no mesmo quadro,
  mudo e em loop, com botão de pausa; com movimento reduzido não toca sozinho (`video-hero.component.tsx`).
- Títulos dos clientes com o nome completo informado (ex.: "Dr. Felipe Bayma", "Janaína Moura Bayma"); os slugs
  antigos (`bayma-advocacia`, `janyana-bayma`) ficaram para não quebrar links já publicados.
- Substituiu o visor "monitor + timeline" e a cartela de frames, que foram removidos.

## Conteúdo provisório

- **"Como funciona"** (5 etapas: briefing, planejamento, produção, pós-produção, entrega, em `perfil.json → processo`)
  voltou a pedido do Victor, com o texto do modelo original. **Confirmar com o Matheus** os compromissos que ela cita
  (por exemplo, "duas rodadas de ajustes" e "equipe enxuta"). Com a lista vazia, a seção some.

- **Resumos dos trabalhos escritos a partir das imagens:** o Matheus não mandou descrições, então o `resumo` de cada
  trabalho em `src/content/projetos.json` descreve só o que aparece nas thumbnails e nos frames dos vídeos (tipo de
  peça, evento, cenário), sem resultados, números ou contexto suposto. O Instagram não mostra mais a legenda no embed
  público, por isso ela não pôde ser usada. A exceção é a Dra. Isadora, cujo resumo veio dela (áreas e vínculos).
  **Confirmar os textos com o Matheus.**
- **Datas são fictícias** nos 7 primeiros trabalhos (`data` em `projetos.json`), pedidas pelo Victor só para compor o
  layout; os 4 trabalhos novos não têm data. Substituir pelas datas reais.

A foto do Sobre já é real: `public/sobre/matheus.jpg` é um recorte do tronco para cima (752×940, 4:5) do original
em `material-bruto/matheus.png`. O nome, o Sobre, os serviços, os trabalhos e o contato já são do Matheus dos Santos Lucas. Ainda faltam:

- E-mail profissional (o campo `contatos.email` é opcional e o canal some sem ele).
- Frame ou vídeo horizontal para o hero, logo.
- Ano, resumo e créditos de cada trabalho, se ele quiser exibir.
- Ao adicionar mídia de outro domínio, inclua a origem em `ORIGENS_IMAGEM` / `ORIGENS_VIDEO` no `next.config.ts`
  (CSP e `images.remotePatterns`).
