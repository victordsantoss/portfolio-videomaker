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
- **Sem embed do Instagram:** cada publicação é um link externo para o post. Não carrega script nem iframe de
  terceiros e a CSP de frames não mudou.
- **Thumbnails locais:** os frames foram baixados das publicações e ficam em `public/trabalhos/<slug>/<código>.jpg`
  (URLs do CDN do Instagram expiram). `imagemConteudoSchema` aceita caminhos de `public/` além de URLs absolutas.
  Pastas de `public/` precisam constar em `PASTAS_PUBLICAS` no `next.config.ts`, senão o redirecionamento de idioma
  as captura.
- **Destaques da seção Trabalhos:** só os trabalhos com `ehDestaque: true` aparecem de cara (hoje Bayma Advocacia,
  Isadora França e Ragi Engenheiro); o restante fica atrás do botão "Ver mais trabalhos (n)"
  (`trabalhos-expansiveis.component.tsx`). O conteúdo escondido já vem no HTML (buscadores o leem); ao abrir, o foco
  vai para o primeiro trabalho revelado. Sem nenhum destaque marcado, todos aparecem e não há botão.
- A mídia é vertical (9:16), então a home trocou a composição de 6 posições em formatos de cinema por uma linha por
  cliente com os frames lado a lado (`LinhaTrabalho`). Cada frame é um link próprio para o post, com animação só dele.

## Hero: imagem + texto direto

- Duas colunas: à esquerda, uma imagem grande de um trabalho real (o 1º item de `perfil.json → hero.destaques`, hoje
  Isadora França) com legenda e link para o trabalho; à direita, a frase direta (`hero.linhasTitulo`, tirada do texto
  do Sobre), a linha de apoio (`hero.subtitulo`), o botão "Pedir orçamento" (abre o WhatsApp) e os clientes como links.
  Acima da frase, "nome · especialidade", para o visitante saber de cara quem é o profissional; a legenda da imagem
  diz "Trabalho para <cliente>", para não parecer que o site é do cliente. No celular a imagem vem primeiro.
- O ideal, quando houver material: um showreel de 30–60 s no quadro do hero ou uma foto de bastidor do Matheus.
- O título acompanha a largura da coluna (`cqw`): a linha mais longa mede ~12,9× o tamanho da fonte, então a fonte é
  `clamp(1.25rem, 7.5cqw, 3.5rem)` e nenhuma linha quebra de 320 px para cima. Se o texto mudar, refaça essa conta.
- **Vídeo:** quando a publicação em destaque ganhar `video` (MP4 em `public/destaques/`), ele toca no mesmo quadro,
  mudo e em loop, com botão de pausa; com movimento reduzido não toca sozinho (`video-hero.component.tsx`).
- Substituiu o visor "monitor + timeline" e a cartela de frames, que foram removidos.

## Conteúdo provisório

- **"Como funciona"** (5 etapas: briefing, planejamento, produção, pós-produção, entrega, em `perfil.json → processo`)
  voltou a pedido do Victor, com o texto do modelo original. **Confirmar com o Matheus** os compromissos que ela cita
  (por exemplo, "duas rodadas de ajustes" e "equipe enxuta"). Com a lista vazia, a seção some.

- **Resumos e datas dos trabalhos são fictícios** (lorem ipsum em `resumo` e datas inventadas em `data`, em
  `src/content/projetos.json`), pedidos pelo Victor só para compor o layout. Substituir pelos dados reais do Matheus.
  Enquanto isso, o lorem ipsum também aparece na descrição para SEO de cada página de trabalho.

O nome, o Sobre, os serviços, os trabalhos e o contato já são do Matheus dos Santos Lucas. Ainda faltam:

- E-mail profissional (o campo `contatos.email` é opcional e o canal some sem ele).
- Foto para o Sobre: hoje é uma silhueta provisória (`public/sobre/foto-provisoria.jpg`); trocar em
  `perfil.json → sobre.foto`. frame ou vídeo horizontal para o hero, logo.
- Ano, resumo e créditos de cada trabalho, se ele quiser exibir.
- Ao adicionar mídia de outro domínio, inclua a origem em `ORIGENS_IMAGEM` / `ORIGENS_VIDEO` no `next.config.ts`
  (CSP e `images.remotePatterns`).
