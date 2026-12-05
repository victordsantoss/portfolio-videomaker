import { describe, expect, it } from 'vitest'

import { FormatoPublicacaoEnum } from '../enums/projeto.enum'
import {
  contarFormatos,
  criarUrlIncorporacaoInstagram,
  detectarFormatoPublicacao,
  identificarPublicacao,
  PADRAO_URL_PUBLICACAO,
} from './publicacao.util'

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

  it('sem link, é um vídeo local', () => {
    expect(detectarFormatoPublicacao(undefined)).toBe(FormatoPublicacaoEnum.VIDEO)
  })
})

describe('criarUrlIncorporacaoInstagram', () => {
  it('monta o endereço /embed/ mantendo o tipo e o código', () => {
    expect(criarUrlIncorporacaoInstagram('https://www.instagram.com/reel/DfF5i4RswKd/')).toBe(
      'https://www.instagram.com/reel/DfF5i4RswKd/embed/',
    )
    expect(criarUrlIncorporacaoInstagram('https://instagram.com/p/DemaILYMS-a')).toBe(
      'https://www.instagram.com/p/DemaILYMS-a/embed/',
    )
  })

  it('não cria embed sem link ou com link fora do padrão', () => {
    expect(criarUrlIncorporacaoInstagram(undefined)).toBeUndefined()
    expect(
      criarUrlIncorporacaoInstagram('https://www.instagram.com/matheuss.lucas/'),
    ).toBeUndefined()
  })
})

describe('identificarPublicacao', () => {
  it('usa o link do post ou, sem ele, o arquivo do vídeo', () => {
    expect(identificarPublicacao({ url: 'https://www.instagram.com/p/a/', video: '/v.mp4' })).toBe(
      'https://www.instagram.com/p/a/',
    )
    expect(identificarPublicacao({ video: '/trabalhos/x/video-01.mp4' })).toBe(
      '/trabalhos/x/video-01.mp4',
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
