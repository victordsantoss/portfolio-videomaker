import { describe, expect, it } from 'vitest'

import { FormatoPublicacaoEnum } from '@/common/enums/projeto.enum'
import { obterDicionario } from '@/common/i18n/dicionario.util'

import { montarFichaProjeto } from './ficha-projeto.util'

const textos = obterDicionario('pt')
const publicacoes = [
  { url: 'a', formato: FormatoPublicacaoEnum.REEL },
  { url: 'b', formato: FormatoPublicacaoEnum.POST },
  { url: 'c', formato: FormatoPublicacaoEnum.POST },
]

describe('montarFichaProjeto', () => {
  it('traz publicações e formatos mesmo sem data nem perfil', () => {
    expect(montarFichaProjeto({ publicacoes }, 'pt', textos)).toEqual([
      { rotulo: 'Publicações', valor: '3' },
      { rotulo: 'Formatos', valor: '1 reel, 2 posts' },
    ])
  })

  it('acrescenta a data e o perfil com link quando cadastrados', () => {
    const ficha = montarFichaProjeto(
      { publicacoes, data: '2026-10-08', instagram: 'cliente' },
      'pt',
      textos,
    )
    expect(ficha[2]).toEqual({ rotulo: 'Data', valor: 'outubro de 2026' })
    expect(ficha[3]).toMatchObject({
      rotulo: 'Perfil',
      valor: '@cliente',
      href: 'https://www.instagram.com/cliente/',
    })
  })
})
