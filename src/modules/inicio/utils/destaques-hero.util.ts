import type { IReferenciaDestaqueModel } from '@/common/models/perfil.model'
import type { IProjetoModel, IPublicacaoModel } from '@/common/models/projeto.model'

/** Uma publicação pronta para o visor do hero, com o trabalho a que pertence. */
export interface IDestaqueHero {
  slug: string
  titulo: string
  descricao?: string
  /** Data do trabalho (AAAA-MM-DD). */
  data?: string
  publicacao: IPublicacaoModel
}

/**
 * Resolve os destaques do hero (perfil.json) contra os trabalhos (projetos.json), na ordem do perfil.
 * Uma referência que não existe quebra o build com a posição e o valor errados, como os services.
 */
export function montarDestaquesHero(
  referencias: IReferenciaDestaqueModel[],
  projetos: IProjetoModel[],
): IDestaqueHero[] {
  return referencias.map((referencia, indice) => {
    const origem = `src/content/perfil.json → hero.destaques[${indice}]`
    const projeto = projetos.find((item) => item.slug === referencia.projeto)
    if (!projeto) {
      throw new Error(`${origem}: trabalho "${referencia.projeto}" não existe em projetos.json.`)
    }
    const publicacao = projeto.publicacoes.find((item) => item.url === referencia.publicacao)
    if (!publicacao) {
      throw new Error(
        `${origem}: a publicação "${referencia.publicacao}" não pertence a "${referencia.projeto}".`,
      )
    }
    return {
      slug: projeto.slug,
      titulo: projeto.titulo,
      descricao: projeto.descricao,
      data: projeto.data,
      publicacao,
    }
  })
}
