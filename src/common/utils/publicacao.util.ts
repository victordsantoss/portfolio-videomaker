import { FormatoPublicacaoEnum } from '../enums/projeto.enum'

/** Endereço aceito para uma publicação: post (/p/) ou reel (/reel/) do Instagram. */
export const PADRAO_URL_PUBLICACAO = /^https:\/\/(?:www\.)?instagram\.com\/(p|reel)\/[\w-]+\/?$/

/** Formato da publicação lido do próprio link; nada é suposto além do que o endereço diz. */
export function detectarFormatoPublicacao(url: string): FormatoPublicacaoEnum {
  return PADRAO_URL_PUBLICACAO.exec(url)?.[1] === 'reel'
    ? FormatoPublicacaoEnum.REEL
    : FormatoPublicacaoEnum.POST
}

/** Quantidade de publicações de cada formato, na ordem do enum, sem os formatos ausentes. */
export function contarFormatos(
  formatos: FormatoPublicacaoEnum[],
): { formato: FormatoPublicacaoEnum; quantidade: number }[] {
  return Object.values(FormatoPublicacaoEnum)
    .map((formato) => ({
      formato,
      quantidade: formatos.filter((item) => item === formato).length,
    }))
    .filter((item) => item.quantidade > 0)
}
