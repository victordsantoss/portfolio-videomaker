import { PlataformaVideoEnum } from '@/common/enums/projeto.enum'
import type { TIdioma } from '@/common/i18n/idioma.constant'
import type { IImagemModel, IVideoModel } from '@/common/models/midia.model'
import type { IProjetoModel, IPublicacaoModel } from '@/common/models/projeto.model'
import {
  criarUrlIncorporacaoInstagram,
  detectarFormatoPublicacao,
} from '@/common/utils/publicacao.util'

import { localizar, localizarTexto, type TImagemConteudo } from '../../_core/conteudo.util'
import type { TProjetoConteudoDto } from './projeto.dto'

/** Endereço do player de cada plataforma, sem cookies de rastreamento quando a plataforma permite. */
const URL_INCORPORACAO: Record<PlataformaVideoEnum, (id: string) => string> = {
  [PlataformaVideoEnum.YOUTUBE]: (id) =>
    `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1`,
  [PlataformaVideoEnum.VIMEO]: (id) =>
    `https://player.vimeo.com/video/${encodeURIComponent(id)}?autoplay=1&dnt=1`,
}

export const ProjetoMapper = {
  paraModel(dto: TProjetoConteudoDto, idioma: TIdioma): IProjetoModel {
    const publicacoes = dto.publicacoes.map((publicacao) =>
      ProjetoMapper.paraPublicacao(publicacao, idioma),
    )
    const capa = dto.capa
      ? ProjetoMapper.paraImagem(dto.capa, idioma)
      : publicacoes.find((publicacao) => publicacao.thumbnail)?.thumbnail

    return {
      slug: dto.slug,
      titulo: localizarTexto(dto.titulo, idioma),
      descricao: dto.descricao ? localizar(dto.descricao, idioma) : undefined,
      instagram: dto.instagram,
      data: dto.data,
      resumo: dto.resumo ? localizar(dto.resumo, idioma) : undefined,
      capa,
      video: dto.video ? ProjetoMapper.paraVideo(dto.video) : undefined,
      publicacoes,
      registros: dto.registros.map((registro) => ProjetoMapper.paraImagem(registro, idioma)),
      creditos: dto.creditos.map((credito) => ({
        funcao: localizar(credito.funcao, idioma),
        nome: credito.nome,
      })),
      ehDestaque: dto.ehDestaque,
    }
  },

  paraPublicacao(
    publicacao: TProjetoConteudoDto['publicacoes'][number],
    idioma: TIdioma,
  ): IPublicacaoModel {
    return {
      url: publicacao.url,
      formato: detectarFormatoPublicacao(publicacao.url),
      thumbnail: publicacao.thumbnail
        ? ProjetoMapper.paraImagem(publicacao.thumbnail, idioma)
        : undefined,
      video: publicacao.video,
      urlIncorporacao: criarUrlIncorporacaoInstagram(publicacao.url),
    }
  },

  paraImagem(imagem: TImagemConteudo, idioma: TIdioma): IImagemModel {
    return { url: imagem.url, alt: localizar(imagem.alt, idioma) }
  },

  paraVideo(video: NonNullable<TProjetoConteudoDto['video']>): IVideoModel {
    return {
      plataforma: video.plataforma,
      urlIncorporacao: URL_INCORPORACAO[video.plataforma](video.id),
    }
  },
}
