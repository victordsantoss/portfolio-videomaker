interface IProjetoComparavel {
  slug: string
}

interface IVizinhos<TProjeto> {
  anterior: TProjeto
  proximo: TProjeto
}

/** Projeto anterior e próximo na ordem do portfólio, voltando ao início no fim da lista. */
export function encontrarVizinhos<TProjeto extends IProjetoComparavel>(
  projetos: TProjeto[],
  slug: string,
): IVizinhos<TProjeto> | undefined {
  const indice = projetos.findIndex((projeto) => projeto.slug === slug)
  if (indice === -1 || projetos.length < 2) return undefined

  const anterior = projetos[(indice - 1 + projetos.length) % projetos.length]
  const proximo = projetos[(indice + 1) % projetos.length]
  return anterior && proximo ? { anterior, proximo } : undefined
}

/** Posição do trabalho na ordem do portfólio, contada a partir de 1; undefined se o slug não existir. */
export function posicaoNaSerie(
  projetos: IProjetoComparavel[],
  slug: string,
): { atual: number; total: number } | undefined {
  const indice = projetos.findIndex((projeto) => projeto.slug === slug)
  return indice === -1 ? undefined : { atual: indice + 1, total: projetos.length }
}

/** Outros trabalhos para sugerir no fim da página: os seguintes na ordem do portfólio. */
export function selecionarOutrosProjetos<TProjeto extends IProjetoComparavel>(
  projetos: TProjeto[],
  atual: TProjeto,
  quantidade: number,
): TProjeto[] {
  const indice = projetos.findIndex((projeto) => projeto.slug === atual.slug)
  return [...projetos.slice(indice + 1), ...projetos.slice(0, Math.max(indice, 0))]
    .filter((projeto) => projeto.slug !== atual.slug)
    .slice(0, quantidade)
}
