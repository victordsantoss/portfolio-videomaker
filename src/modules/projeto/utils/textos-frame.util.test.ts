import { describe, expect, it } from 'vitest'

import { obterDicionario } from '@/common/i18n/dicionario.util'

import { montarTextosFrame } from './textos-frame.util'

describe('montarTextosFrame', () => {
  it('reúne os textos do frame e da prévia no idioma pedido', () => {
    const textos = montarTextosFrame(obterDicionario('pt'))
    expect(textos.abrir).toBe('Ver prévia')
    expect(textos.abrirNoInstagram).toBe('Abrir no Instagram')
    expect(montarTextosFrame(obterDicionario('en')).abrir).toBe('Preview')
  })
})
