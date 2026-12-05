import { ArrowLeftIcon } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { projetoService } from '@/api/resources/projeto/server/projeto.service'
import { obterDicionario } from '@/common/i18n/dicionario.util'
import type { TIdioma } from '@/common/i18n/idioma.constant'
import { criarLinkInstagram } from '@/common/utils/contato.util'
import { formatarMesAno } from '@/common/utils/data.util'
import { Ancoras, Rotas } from '@/common/utils/rotas.util'

import { ProjetoPaginas } from '../../domain/navegacao.constant'
import { resumirFormatos } from '../../utils/formatos-projeto.util'
import { gerarMetadadosProjeto } from '../../utils/projeto-metadados.util'
import { montarTextosFrame } from '../../utils/textos-frame.util'
import { encontrarVizinhos, selecionarOutrosProjetos } from '../../utils/vizinhos-projeto.util'
import { CreditosProjeto } from './components/creditos-projeto.component'
import { FichaProjeto } from './components/ficha-projeto.component'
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
  const ficha = [
    {
      rotulo: textos.projeto.publicacoes,
      valor: String(projeto.publicacoes.length),
    },
    {
      rotulo: textos.projeto.formatos,
      valor: resumirFormatos(projeto.publicacoes, textos.projeto.contarFormato, ', '),
    },
    ...(projeto.data
      ? [{ rotulo: textos.projeto.data, valor: formatarMesAno(projeto.data, idioma) }]
      : []),
    ...(projeto.instagram
      ? [
          {
            rotulo: textos.projeto.perfil,
            valor: `@${projeto.instagram}`,
            href: criarLinkInstagram(projeto.instagram),
            textoNovaAba: textos.contato.abreEmNovaAba,
          },
        ]
      : []),
  ]

  return (
    <article>
      <header className="moldura pt-10 pb-12 md:pt-16 md:pb-16">
        <Link
          href={Rotas.secao(idioma, Ancoras.TRABALHOS)}
          className="inline-flex items-center gap-2 py-2 text-muted-foreground text-sm transition-colors hover:text-foreground"
        >
          <ArrowLeftIcon aria-hidden="true" strokeWidth={1.5} className="size-4" />
          {textos.projeto.todosOsTrabalhos}
        </Link>
        <h1 className="titulo-cinema mt-10 text-[clamp(2.75rem,9vw,8rem)] md:mt-14">
          {projeto.titulo}
        </h1>
        {projeto.descricao ? (
          <p className="mt-5 text-[1.125rem] text-muted-foreground md:mt-6 md:text-xl">
            {projeto.descricao}
          </p>
        ) : null}
        <div className="mt-12 md:mt-16">
          <FichaProjeto itens={ficha} />
        </div>
        {projeto.resumo ? (
          <p className="titulo-secao mt-12 max-w-3xl text-[1.5rem] text-texto-apoio md:mt-16 md:text-[2rem]">
            {projeto.resumo}
          </p>
        ) : null}
      </header>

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

      <PublicacoesProjeto
        tituloProjeto={projeto.titulo}
        publicacoes={projeto.publicacoes}
        textos={{
          titulo: textos.projeto.publicacoes,
          formatos: textos.formatosPublicacao,
          frame: montarTextosFrame(textos),
        }}
      />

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
