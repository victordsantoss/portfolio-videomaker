import { describe, expect, it } from 'vitest'

import { FormatoPublicacaoEnum } from '@/common/enums/projeto.enum'
import type { IProjetoModel } from '@/common/models/projeto.model'

import { montarDestaquesHero } from './destaques-hero.util'

const projeto = (slug: string, urls: string[]): IProjetoModel => ({
  slug,
  titulo: slug.toUpperCase(),
  publicacoes: urls.map((url) => ({ url, formato: FormatoPublicacaoEnum.POST })),
  registros: [],
  creditos: [],
  ehDestaque: true,
})

const PROJETOS = [
  projeto('a', ['https://x/p/1/', 'https://x/p/2/']),
  projeto('b', ['https://x/p/3/']),
]

describe('montarDestaquesHero', () => {
  it('resolve trabalho e publicação na ordem do perfil', () => {
    const destaques = montarDestaquesHero(
      [
        { projeto: 'b', publicacao: 'https://x/p/3/' },
        { projeto: 'a', publicacao: 'https://x/p/2/' },
      ],
      PROJETOS,
    )
    expect(destaques.map((item) => [item.slug, item.publicacao.url])).toEqual([
      ['b', 'https://x/p/3/'],
      ['a', 'https://x/p/2/'],
    ])
    expect(destaques[0]?.titulo).toBe('B')
  })

  it('aponta o destaque com trabalho inexistente', () => {
    expect(() =>
      montarDestaquesHero([{ projeto: 'z', publicacao: 'https://x/p/1/' }], PROJETOS),
    ).toThrow(/hero\.destaques\[0\].*"z"/)
  })

  it('aponta a publicação que não é do trabalho', () => {
    expect(() =>
      montarDestaquesHero([{ projeto: 'a', publicacao: 'https://x/p/3/' }], PROJETOS),
    ).toThrow(/não pertence a "a"/)
  })
})
