import type { FormatoPublicacaoEnum } from '../enums/projeto.enum'
import type { IImagemModel, IVideoModel } from './midia.model'

export interface ICreditoModel {
  funcao: string
  nome: string
}

/** Publicação original de um trabalho (hoje, um post ou reel do Instagram). */
export interface IPublicacaoModel {
  url: string
  formato: FormatoPublicacaoEnum
  thumbnail?: IImagemModel
  /** Endereço do MP4 local, quando houver o arquivo do vídeo. */
  video?: string
}

/**
 * Trabalho do portfólio já resolvido para um idioma. Hoje cada trabalho é um cliente, marca ou
 * projeto, com as publicações feitas para ele; os campos opcionais só aparecem quando cadastrados.
 */
export interface IProjetoModel {
  slug: string
  titulo: string
  /** Quem é o cliente, como informado por ele (ex.: "Advogada, professora e palestrante"). */
  descricao?: string
  /** Data do trabalho (AAAA-MM-DD); a exibição formata por idioma. */
  data?: string
  resumo?: string
  /** Capa explícita ou, sem ela, a thumbnail da primeira publicação. */
  capa?: IImagemModel
  video?: IVideoModel
  publicacoes: IPublicacaoModel[]
  registros: IImagemModel[]
  creditos: ICreditoModel[]
  ehDestaque: boolean
}
