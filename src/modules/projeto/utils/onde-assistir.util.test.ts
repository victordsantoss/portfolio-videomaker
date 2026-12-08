import { describe, expect, it } from 'vitest'

import { OrigemPublicacaoEnum } from '@/common/enums/projeto.enum'

import { classificarOrigem, origemDaPublicacao } from './onde-assistir.util'

describe('origemDaPublicacao', () => {
  it('é o site quando há MP4 local e o Instagram quando não há', () => {
    expect(origemDaPublicacao({ video: '/trabalhos/x/video-01.mp4' })).toBe(
      OrigemPublicacaoEnum.SITE,
    )
    expect(origemDaPublicacao({})).toBe(OrigemPublicacaoEnum.INSTAGRAM)
  })
})

describe('classificarOrigem', () => {
  it('é Instagram quando nenhuma publicação tem vídeo local', () => {
    expect(classificarOrigem([{}, {}])).toBe(OrigemPublicacaoEnum.INSTAGRAM)
  })

  it('é o site quando todas têm vídeo local', () => {
    expect(classificarOrigem([{ video: '/a.mp4' }, { video: '/b.mp4' }])).toBe(
      OrigemPublicacaoEnum.SITE,
    )
  })

  it('é mista quando há das duas origens', () => {
    expect(classificarOrigem([{ video: '/a.mp4' }, {}])).toBe(OrigemPublicacaoEnum.MISTA)
  })
})
