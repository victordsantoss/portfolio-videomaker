import { z } from 'zod'

import { PlataformaVideoEnum } from '@/common/enums/projeto.enum'
import { PADRAO_URL_PUBLICACAO } from '@/common/utils/publicacao.util'

import {
  enderecoMidiaSchema,
  imagemConteudoSchema,
  textoFixoOuLocalizadoSchema,
  textoLocalizadoSchema,
} from '../../_core/conteudo.util'

const publicacaoConteudoSchema = z.object({
  url: z.string().regex(PADRAO_URL_PUBLICACAO, 'Use o link de um post (/p/) ou reel (/reel/).'),
  /** Frame da publicação salvo em public/; sem ele, aparece um quadro neutro. */
  thumbnail: imagemConteudoSchema.optional(),
  /** Arquivo MP4 do vídeo (ex.: /destaques/<slug>.mp4), usado no hero; a thumbnail vira o pôster. */
  video: enderecoMidiaSchema.optional(),
})

/**
 * Formato de cada trabalho em src/content/projetos.json. Só `slug`, `titulo` e `publicacoes`
 * são obrigatórios: o restante entra quando houver informação confirmada.
 */
export const projetoConteudoSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use letras minúsculas, números e hífens.'),
  titulo: textoFixoOuLocalizadoSchema,
  descricao: textoLocalizadoSchema.optional(),
  /** Data do trabalho no formato AAAA-MM-DD. */
  data: z.iso.date().optional(),
  resumo: textoLocalizadoSchema.optional(),
  capa: imagemConteudoSchema.optional(),
  video: z
    .object({ plataforma: z.enum(PlataformaVideoEnum), id: z.string().trim().min(1) })
    .optional(),
  publicacoes: z.array(publicacaoConteudoSchema).min(1),
  registros: z.array(imagemConteudoSchema).default([]),
  creditos: z
    .array(z.object({ funcao: textoLocalizadoSchema, nome: z.string().trim().min(1) }))
    .default([]),
  ehDestaque: z.boolean(),
})

export const listaProjetosConteudoSchema = z
  .array(projetoConteudoSchema)
  .refine(
    (projetos) => new Set(projetos.map((projeto) => projeto.slug)).size === projetos.length,
    'Cada projeto precisa de um slug único.',
  )

export type TProjetoConteudoDto = z.infer<typeof projetoConteudoSchema>
