import { z } from 'zod'

import type { TIdioma } from '@/common/i18n/idioma.constant'

/** Texto escrito em todos os idiomas publicados. */
export const textoLocalizadoSchema = z.object({
  pt: z.string().trim().min(1),
  en: z.string().trim().min(1),
}) satisfies z.ZodType<Record<TIdioma, string>>

/** Nome próprio (cliente, marca) escrito uma vez só, ou texto com versão em cada idioma. */
export const textoFixoOuLocalizadoSchema = z.union([
  z.string().trim().min(1),
  textoLocalizadoSchema,
])

/** Endereço de mídia: URL absoluta de um domínio liberado ou caminho de um arquivo em public/. */
export const enderecoMidiaSchema = z.union([
  z.url(),
  z
    .string()
    .regex(/^\/(?!\/)\S+$/, 'Use uma URL absoluta ou um caminho de public/ começando com /.'),
])

export const imagemConteudoSchema = z.object({
  url: enderecoMidiaSchema,
  alt: textoLocalizadoSchema,
})

export type TTextoLocalizado = z.infer<typeof textoLocalizadoSchema>
export type TImagemConteudo = z.infer<typeof imagemConteudoSchema>
export type TTextoFixoOuLocalizado = z.infer<typeof textoFixoOuLocalizadoSchema>

/** Escolhe a versão do texto no idioma pedido. */
export function localizar<TValor>(texto: Record<TIdioma, TValor>, idioma: TIdioma): TValor {
  return texto[idioma]
}

/** Resolve um texto que pode ser fixo (igual em todos os idiomas) ou localizado. */
export function localizarTexto(texto: TTextoFixoOuLocalizado, idioma: TIdioma): string {
  return typeof texto === 'string' ? texto : localizar(texto, idioma)
}

/** Valida um conteúdo local e explica onde está o erro, para o build falhar com uma mensagem útil. */
export function validarConteudo<TSchema extends z.ZodType>(
  schema: TSchema,
  dados: unknown,
  origem: string,
): z.infer<TSchema> {
  const resultado = schema.safeParse(dados)
  if (resultado.success) return resultado.data
  throw new Error(`Conteúdo inválido em ${origem}:\n${z.prettifyError(resultado.error)}`)
}

/** Tira o conteúdo de exemplo (`ehExemplo`), a não ser que o ambiente peça para exibi-lo (só `pnpm dev`). */
export function filtrarExemplos<TItem extends { ehExemplo: boolean }>(
  itens: TItem[],
  exibirExemplos: boolean,
): TItem[] {
  return exibirExemplos ? itens : itens.filter((item) => !item.ehExemplo)
}
