import { FormatoPublicacaoEnum } from '../enums/projeto.enum'

/** Endereço aceito para uma publicação: post (/p/) ou reel (/reel/) do Instagram. */
export const PADRAO_URL_PUBLICACAO = /^https:\/\/(?:www\.)?instagram\.com\/(p|reel)\/([\w-]+)\/?$/

/**
 * Formato da publicação lido do próprio link; nada é suposto além do que o endereço diz.
 * Sem link (só o arquivo do vídeo), é um vídeo local.
 */
export function detectarFormatoPublicacao(url: string | undefined): FormatoPublicacaoEnum {
  if (!url) return FormatoPublicacaoEnum.VIDEO
  return PADRAO_URL_PUBLICACAO.exec(url)?.[1] === 'reel'
    ? FormatoPublicacaoEnum.REEL
    : FormatoPublicacaoEnum.POST
}

/**
 * Endereço do embed oficial do Instagram para a publicação (página /embed/, sem o script de
 * terceiros). Só funciona para perfis públicos; um link fora do padrão não tem embed.
 */
export function criarUrlIncorporacaoInstagram(url: string | undefined): string | undefined {
  const partes = url ? PADRAO_URL_PUBLICACAO.exec(url) : null
  if (!partes) return undefined
  const [, tipo, codigo] = partes
  return `https://www.instagram.com/${tipo}/${codigo}/embed/`
}

/** Identificador estável de uma publicação: o link do post ou, sem ele, o arquivo do vídeo. */
export function identificarPublicacao(publicacao: { url?: string; video?: string }): string {
  return publicacao.url ?? publicacao.video ?? ''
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
