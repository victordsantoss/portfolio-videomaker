import { z } from 'zod'

import {
  imagemConteudoSchema,
  textoFixoOuLocalizadoSchema,
  textoLocalizadoSchema,
} from '../../_core/conteudo.util'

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
        /** Nome de quem deu o depoimento. */
        autor: z.string().trim().min(1),
        funcao: textoLocalizadoSchema.optional(),
        /** Projeto feito para essa pessoa, como deve aparecer (ex.: "Cobertura do congresso"). */
        projeto: textoFixoOuLocalizadoSchema.optional(),
        /** Slug do trabalho em src/content/projetos.json, para o nome do projeto virar link. */
        slugProjeto: z.string().trim().min(1).optional(),
        /** Foto de quem deu o depoimento; sem ela, aparecem as iniciais. */
        foto: imagemConteudoSchema.optional(),
        /** Estrelas, de 1 a 5. */
        nota: z.number().int().min(1).max(5),
        /**
         * Depoimento de exemplo, só para desenhar a seção: aparece em `pnpm dev` e nunca no build
         * de produção. Nunca marque um depoimento real com isto, nem use clientes reais em exemplos.
         */
        ehExemplo: z.boolean().default(false),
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
