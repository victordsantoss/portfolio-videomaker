import type { IDepoimentoModel } from '@/common/models/perfil.model'

/** Depoimento pronto para a seção, com o link do projeto já resolvido. */
export interface IDepoimentoItemModel extends IDepoimentoModel {
  hrefProjeto?: string
}
