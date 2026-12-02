import { z } from 'zod'

import { imagemConteudoSchema, textoLocalizadoSchema } from '../../_core/conteudo.util'

const itemTextoSchema = z.object({
  titulo: textoLocalizadoSchema,
  descricao: textoLocalizadoSchema,
})

/** Formato de src/content/perfil.json. */
export const perfilConteudoSchema = z.object({
  nome: z.string().trim().min(1),
  especialidade: textoLocalizadoSchema,
  hero: z.object({
    linhasTitulo: z.object({
      pt: z.array(z.string().trim().min(1)).min(1),
      en: z.array(z.string().trim().min(1)).min(1),
    }),
    subtitulo: textoLocalizadoSchema,
    local: textoLocalizadoSchema.optional(),
    /** Publicações em destaque no visor do hero, na ordem de exibição. */
    destaques: z
      .array(
        z.object({
          /** Slug do trabalho em src/content/projetos.json. */
          projeto: z.string().trim().min(1),
          /** Link da publicação desse trabalho. */
          publicacao: z.string().trim().min(1),
        }),
      )
      .min(1),
  }),
  sobre: z.object({
    foto: imagemConteudoSchema.optional(),
    paragrafos: z.array(textoLocalizadoSchema).min(1),
    fatos: z
      .array(z.object({ rotulo: textoLocalizadoSchema, valor: textoLocalizadoSchema }))
      .default([]),
  }),
  servicos: z.array(itemTextoSchema),
  processo: z.array(itemTextoSchema).default([]),
  clientes: z
    .array(z.object({ nome: z.string().trim().min(1), logo: imagemConteudoSchema.optional() }))
    .default([]),
  depoimentos: z
    .array(
      z.object({
        texto: textoLocalizadoSchema,
        autor: z.string().trim().min(1),
        funcao: textoLocalizadoSchema,
        projeto: z.string().trim().min(1).optional(),
      }),
    )
    .default([]),
  contatos: z.object({
    /** Opcional até haver um e-mail confirmado. */
    email: z.email().optional(),
    whatsapp: z
      .string()
      .regex(/^\d{10,15}$/, 'Use só dígitos, com DDI e DDD.')
      .optional(),
    instagram: z.string().trim().min(1).optional(),
  }),
})

export type TPerfilConteudoDto = z.infer<typeof perfilConteudoSchema>
