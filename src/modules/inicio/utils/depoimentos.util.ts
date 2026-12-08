import type { IDepoimentoModel } from '@/common/models/perfil.model'

import type { IDepoimentoItemModel } from '../domain/depoimento.model'

interface IProjetoReferenciavel {
  slug: string
}

/** Iniciais para o avatar sem foto: primeira letra do primeiro e do último nome (ex.: "MA"). */
export function iniciaisDoNome(nome: string): string {
  const partes = nome.trim().split(/\s+/).filter(Boolean)
  const primeira = partes[0]?.[0] ?? ''
  const ultima = partes.length > 1 ? (partes.at(-1)?.[0] ?? '') : ''
  return `${primeira}${ultima}`.toLocaleUpperCase('pt-BR')
}

/**
 * Liga cada depoimento à página do trabalho, quando houver `slugProjeto`. Um slug que não existe
 * quebra o build com a posição e o valor errados, como os destaques do hero.
 */
export function montarDepoimentos(
  depoimentos: IDepoimentoModel[],
  projetos: IProjetoReferenciavel[],
  hrefProjeto: (slug: string) => string,
): IDepoimentoItemModel[] {
  return depoimentos.map((depoimento, indice) => {
    if (!depoimento.slugProjeto) return depoimento
    const existe = projetos.some((projeto) => projeto.slug === depoimento.slugProjeto)
    if (!existe) {
      throw new Error(
        `src/content/perfil.json → depoimentos[${indice}]: trabalho "${depoimento.slugProjeto}" não existe em projetos.json.`,
      )
    }
    return { ...depoimento, hrefProjeto: hrefProjeto(depoimento.slugProjeto) }
  })
}
