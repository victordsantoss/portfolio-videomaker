import { describe, expect, it } from 'vitest'

import { FormatoPublicacaoEnum } from '@/common/enums/projeto.enum'

import { resumirFormatos } from './formatos-projeto.util'

const contar = (formato: FormatoPublicacaoEnum, quantidade: number) =>
  `${quantidade} ${formato.toLowerCase()}`

describe('resumirFormatos', () => {
  it('junta os formatos presentes na ordem do enum', () => {
    const publicacoes = [
      { url: 'a', formato: FormatoPublicacaoEnum.POST },
      { url: 'b', formato: FormatoPublicacaoEnum.REEL },
      { url: 'c', formato: FormatoPublicacaoEnum.POST },
    ]
    expect(resumirFormatos(publicacoes, contar)).toBe('1 reel · 2 post')
    expect(resumirFormatos(publicacoes, contar, ', ')).toBe('1 reel, 2 post')
  })
})
