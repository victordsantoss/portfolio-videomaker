import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { projetoService } from '@/api/resources/projeto/server/projeto.service'
import { OrigemPublicacaoEnum } from '@/common/enums/projeto.enum'
import { obterDicionario } from '@/common/i18n/dicionario.util'
import type { TIdioma } from '@/common/i18n/idioma.constant'
import { Ancoras, Rotas } from '@/common/utils/rotas.util'

import { ProjetoPaginas } from '../../domain/navegacao.constant'
import { montarFichaProjeto } from '../../utils/ficha-projeto.util'
import { classificarOrigem } from '../../utils/onde-assistir.util'
import { gerarMetadadosProjeto } from '../../utils/projeto-metadados.util'
import { montarTextosFrame } from '../../utils/textos-frame.util'
import {
  encontrarVizinhos,
  posicaoNaSerie,
  selecionarOutrosProjetos,
} from '../../utils/vizinhos-projeto.util'
import { CabecalhoProjeto } from './components/cabecalho-projeto.component'
import { ContextoProjeto } from './components/contexto-projeto.component'
import { CreditosProjeto } from './components/creditos-projeto.component'
import { NavegacaoVizinhos } from './components/navegacao-vizinhos.component'
import { OutrosProjetos } from './components/outros-projetos.component'
import { PublicacoesProjeto } from './components/publicacoes-projeto.component'
import { RegistrosProjeto } from './components/registros-projeto.component'
import { ReprodutorVideo } from './components/reprodutor-video.component'

interface IProps {
  idioma: TIdioma
  slug: string
}

export async function DetalheProjetoPage({ idioma, slug }: Readonly<IProps>) {
  const [projeto, projetos] = await Promise.all([
    projetoService.buscarPorSlug(idioma, slug),
    projetoService.listar(idioma),
  ])
  if (!projeto) notFound()

  const textos = obterDicionario(idioma)
  const vizinhos = encontrarVizinhos(projetos, projeto.slug)
  const outros = selecionarOutrosProjetos(projetos, projeto, 3)
  const origem = classificarOrigem(projeto.publicacoes)

  return (
    <article>
      <CabecalhoProjeto
        titulo={projeto.titulo}
        descricao={projeto.descricao}
        hrefVoltar={Rotas.secao(idioma, Ancoras.TRABALHOS)}
        posicao={posicaoNaSerie(projetos, projeto.slug)}
        textos={{ voltar: textos.projeto.todosOsTrabalhos, posicao: textos.projeto.posicao }}
      />

      {projeto.video && projeto.capa ? (
        <div className="moldura pb-20 md:pb-28">
          <ReprodutorVideo
            video={projeto.video}
            capa={projeto.capa}
            tituloProjeto={projeto.titulo}
            textos={{
              assistir: textos.projeto.assistir,
              assistirTitulo: textos.projeto.assistirTitulo,
            }}
          />
        </div>
      ) : null}

      <div className="moldura grid gap-14 pb-16 md:grid-cols-12 md:gap-6 md:pb-24">
        <ContextoProjeto
          resumo={projeto.resumo}
          ficha={montarFichaProjeto(projeto, idioma, textos)}
          ondeAssistir={{
            titulo: textos.projeto.ondeAssistir,
            texto: textos.projeto.ondeAssistirTexto[origem],
          }}
        />

        <PublicacoesProjeto
          className="md:col-span-7 md:col-start-6"
          tituloProjeto={projeto.titulo}
          publicacoes={projeto.publicacoes}
          mostrarOrigem={origem === OrigemPublicacaoEnum.MISTA}
          textos={{
            titulo: textos.projeto.publicacoes,
            formatos: textos.formatosPublicacao,
            origem: textos.projeto.origemFrame,
            frame: montarTextosFrame(textos),
          }}
        />
      </div>

      <RegistrosProjeto registros={projeto.registros} titulo={textos.projeto.registros} />
      <CreditosProjeto creditos={projeto.creditos} titulo={textos.projeto.creditos} />

      {vizinhos ? (
        <NavegacaoVizinhos
          anterior={{
            href: ProjetoPaginas.detalhe(idioma, vizinhos.anterior.slug),
            titulo: vizinhos.anterior.titulo,
          }}
          proximo={{
            href: ProjetoPaginas.detalhe(idioma, vizinhos.proximo.slug),
            titulo: vizinhos.proximo.titulo,
          }}
          textos={{
            anterior: textos.projeto.anterior,
            proximo: textos.projeto.proximo,
            rotulo: textos.projeto.outrosProjetos,
          }}
        />
      ) : null}

      <OutrosProjetos idioma={idioma} projetos={outros} textos={textos} />
    </article>
  )
}

/** Metadados da rota de detalhe. Slug desconhecido não gera metadados: a página chama notFound(). */
export async function gerarMetadadosDetalheProjeto({ idioma, slug }: IProps): Promise<Metadata> {
  const projeto = await projetoService.buscarPorSlug(idioma, slug)
  return projeto ? gerarMetadadosProjeto(projeto, idioma, obterDicionario(idioma)) : {}
}

/** Slugs gerados no build, para cada idioma. */
export async function gerarSlugsDetalheProjeto(): Promise<{ slug: string }[]> {
  const slugs = await projetoService.listarSlugs()
  return slugs.map((slug) => ({ slug }))
}
