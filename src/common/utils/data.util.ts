import type { TIdioma } from '../i18n/idioma.constant'
import { IdiomaMapper } from '../mappers/idioma.mapper'

/**
 * Mês e ano de uma data AAAA-MM-DD no idioma da página (ex.: "novembro de 2026", "November 2026").
 * Lida em UTC para o dia não mudar com o fuso de quem gera a página.
 */
export function formatarMesAno(dataIso: string, idioma: TIdioma): string {
  return new Intl.DateTimeFormat(IdiomaMapper[idioma].tag, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${dataIso}T00:00:00Z`))
}
