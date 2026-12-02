import type { Metadata } from 'next'

import type { IDicionario } from '@/common/i18n/dicionario.type'
import type { TIdioma } from '@/common/i18n/idioma.constant'
import { IdiomaMapper } from '@/common/mappers/idioma.mapper'
import type { IProjetoModel } from '@/common/models/projeto.model'
import { criarAlternativasIdioma, listarLocalesAlternativos } from '@/common/utils/metadados.util'

import { caminhoProjetoSemIdioma } from '../domain/navegacao.constant'

/**
 * Metadados da página de um trabalho: título, descrição, hreflang e capa no Open Graph.
 * Sem resumo cadastrado, a descrição junta o que se sabe: quem é o cliente e quantas publicações há.
 */
export function gerarMetadadosProjeto(
  projeto: IProjetoModel,
  idioma: TIdioma,
  textos: IDicionario,
): Metadata {
  const alternativas = criarAlternativasIdioma(caminhoProjetoSemIdioma(projeto.slug), idioma)
  const descricao =
    projeto.resumo ??
    [projeto.descricao, textos.projeto.contarPublicacoes(projeto.publicacoes.length)]
      .filter(Boolean)
      .join('. ')

  return {
    title: projeto.titulo,
    description: descricao,
    alternates: alternativas,
    openGraph: {
      type: 'article',
      title: projeto.titulo,
      description: descricao,
      url: alternativas.canonical,
      locale: IdiomaMapper[idioma].openGraph,
      alternateLocale: listarLocalesAlternativos(idioma),
      images: projeto.capa ? [{ url: projeto.capa.url, alt: projeto.capa.alt }] : undefined,
    },
    twitter: { card: 'summary_large_image' },
  }
}
