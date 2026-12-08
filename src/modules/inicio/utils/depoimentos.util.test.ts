import { describe, expect, it } from 'vitest'

import { iniciaisDoNome, montarDepoimentos } from './depoimentos.util'

describe('iniciaisDoNome', () => {
  it('usa o primeiro e o último nome', () => {
    expect(iniciaisDoNome('Mariana de Albuquerque')).toBe('MA')
  })

  it('aceita nome único e espaços sobrando', () => {
    expect(iniciaisDoNome('  rafael ')).toBe('R')
  })
})

describe('montarDepoimentos', () => {
  const base = { texto: 't', autor: 'A', nota: 5, ehExemplo: false }
  const href = (slug: string) => `/pt/projetos/${slug}`

  it('resolve o link do trabalho quando há slug', () => {
    const [item] = montarDepoimentos([{ ...base, slugProjeto: 'oleg' }], [{ slug: 'oleg' }], href)
    expect(item?.hrefProjeto).toBe('/pt/projetos/oleg')
  })

  it('mantém sem link quando não há slug', () => {
    const [item] = montarDepoimentos([base], [], href)
    expect(item?.hrefProjeto).toBeUndefined()
  })

  it('quebra com a posição quando o slug não existe', () => {
    expect(() => montarDepoimentos([{ ...base, slugProjeto: 'x' }], [], href)).toThrow(
      'depoimentos[0]',
    )
  })
})
