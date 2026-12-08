import { describe, expect, it } from 'vitest'

import {
  encontrarVizinhos,
  posicaoNaSerie,
  selecionarOutrosProjetos,
} from './vizinhos-projeto.util'

const PROJETOS = [{ slug: 'a' }, { slug: 'b' }, { slug: 'c' }, { slug: 'd' }]

describe('encontrarVizinhos', () => {
  it('devolve anterior e próximo', () => {
    expect(encontrarVizinhos(PROJETOS, 'b')).toEqual({
      anterior: PROJETOS[0],
      proximo: PROJETOS[2],
    })
  })

  it('volta ao início nas pontas da lista', () => {
    expect(encontrarVizinhos(PROJETOS, 'a')?.anterior.slug).toBe('d')
    expect(encontrarVizinhos(PROJETOS, 'd')?.proximo.slug).toBe('a')
  })

  it('devolve undefined para slug desconhecido ou lista com um item', () => {
    expect(encontrarVizinhos(PROJETOS, 'x')).toBeUndefined()
    expect(encontrarVizinhos([PROJETOS[0] as (typeof PROJETOS)[0]], 'a')).toBeUndefined()
  })
})

describe('selecionarOutrosProjetos', () => {
  it('segue a ordem do portfólio, volta ao início e nunca inclui o atual', () => {
    const atual = PROJETOS[2] as (typeof PROJETOS)[0]
    expect(selecionarOutrosProjetos(PROJETOS, atual, 3).map((p) => p.slug)).toEqual(['d', 'a', 'b'])
  })

  it('respeita a quantidade pedida', () => {
    const atual = PROJETOS[3] as (typeof PROJETOS)[0]
    expect(selecionarOutrosProjetos(PROJETOS, atual, 2)).toHaveLength(2)
  })
})

describe('posicaoNaSerie', () => {
  it('conta a partir de 1, com o total da lista', () => {
    expect(posicaoNaSerie(PROJETOS, 'b')).toEqual({ atual: 2, total: 4 })
  })

  it('devolve undefined para slug desconhecido', () => {
    expect(posicaoNaSerie(PROJETOS, 'x')).toBeUndefined()
  })
})
