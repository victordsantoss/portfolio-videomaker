import { OrigemPublicacaoEnum } from '@/common/enums/projeto.enum'

interface IPublicacaoComOrigem {
  /** MP4 local: toca no próprio site. */
  video?: string
}

/** Onde uma publicação é reproduzida: o MP4 local toca no site; sem ele, a origem é o Instagram. */
export function origemDaPublicacao(
  publicacao: IPublicacaoComOrigem,
): OrigemPublicacaoEnum.INSTAGRAM | OrigemPublicacaoEnum.SITE {
  return publicacao.video ? OrigemPublicacaoEnum.SITE : OrigemPublicacaoEnum.INSTAGRAM
}

/** Onde as publicações de um trabalho são reproduzidas, para a nota "Onde assistir" do detalhe. */
export function classificarOrigem(publicacoes: IPublicacaoComOrigem[]): OrigemPublicacaoEnum {
  const origens = new Set(publicacoes.map(origemDaPublicacao))
  if (origens.size > 1) return OrigemPublicacaoEnum.MISTA
  return origens.has(OrigemPublicacaoEnum.SITE)
    ? OrigemPublicacaoEnum.SITE
    : OrigemPublicacaoEnum.INSTAGRAM
}
