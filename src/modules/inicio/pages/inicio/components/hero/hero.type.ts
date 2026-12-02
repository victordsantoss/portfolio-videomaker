import type { IPublicacaoModel } from '@/common/models/projeto.model'

/** A publicação em destaque no hero, já com textos e link resolvidos no servidor. */
export interface IDestaqueHeroItem {
  titulo: string
  href: string
  /** Formato já traduzido (ex.: "Post"). */
  formato: string
  /** Data já formatada no idioma da página (ex.: "outubro de 2026"). */
  data?: string
  publicacao: IPublicacaoModel
}

export interface ILinkCliente {
  titulo: string
  href: string
}
