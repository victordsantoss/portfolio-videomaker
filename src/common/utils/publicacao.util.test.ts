import { describe, expect, it } from 'vitest'

import { FormatoPublicacaoEnum } from '../enums/projeto.enum'
import { contarFormatos, detectarFormatoPublicacao, PADRAO_URL_PUBLICACAO } from './publicacao.util'

describe('detectarFormatoPublicacao', () => {
  it('reconhece reels pelo caminho /reel/', () => {
    expect(detectarFormatoPublicacao('https://www.instagram.com/reel/DfF5i4RswKd/')).toBe(
      FormatoPublicacaoEnum.REEL,
    )
  })

  it('trata /p/ como post', () => {
    expect(detectarFormatoPublicacao('https://www.instagram.com/p/DemaILYMS-a/')).toBe(
      FormatoPublicacaoEnum.POST,
    )
  })
})

describe('PADRAO_URL_PUBLICACAO', () => {
  it('aceita só links de post ou reel do Instagram', () => {
    expect(PADRAO_URL_PUBLICACAO.test('https://www.instagram.com/p/Dakx77rg5_C/')).toBe(true)
    expect(PADRAO_URL_PUBLICACAO.test('https://www.instagram.com/matheuss.lucas/')).toBe(false)
    expect(PADRAO_URL_PUBLICACAO.test('https://example.com/p/abc/')).toBe(false)
  })
})

describe('contarFormatos', () => {
  it('conta cada formato e omite os ausentes', () => {
    expect(
      contarFormatos([
        FormatoPublicacaoEnum.POST,
        FormatoPublicacaoEnum.REEL,
        FormatoPublicacaoEnum.POST,
      ]),
    ).toEqual([
      { formato: FormatoPublicacaoEnum.REEL, quantidade: 1 },
      { formato: FormatoPublicacaoEnum.POST, quantidade: 2 },
    ])
    expect(contarFormatos([FormatoPublicacaoEnum.POST])).toEqual([
      { formato: FormatoPublicacaoEnum.POST, quantidade: 1 },
    ])
  })
})
