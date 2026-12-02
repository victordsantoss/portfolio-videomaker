import type { FormatoPublicacaoEnum } from '@/common/enums/projeto.enum'
import type { IPublicacaoModel } from '@/common/models/projeto.model'
import { contarFormatos } from '@/common/utils/publicacao.util'

/** Resume os formatos das publicações de um trabalho, ex.: "1 reel · 3 posts". */
export function resumirFormatos(
  publicacoes: IPublicacaoModel[],
  contarFormato: (formato: FormatoPublicacaoEnum, quantidade: number) => string,
  separador = ' · ',
): string {
  return contarFormatos(publicacoes.map((publicacao) => publicacao.formato))
    .map(({ formato, quantidade }) => contarFormato(formato, quantidade))
    .join(separador)
}
