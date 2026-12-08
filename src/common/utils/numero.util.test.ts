import { describe, expect, it } from 'vitest'

import { formatarNumeroRolo } from './numero.util'

describe('formatarNumeroRolo', () => {
  it('completa com zero à esquerda até dois dígitos', () => {
    expect(formatarNumeroRolo(1)).toBe('01')
    expect(formatarNumeroRolo(11)).toBe('11')
  })

  it('não corta números com mais de dois dígitos', () => {
    expect(formatarNumeroRolo(120)).toBe('120')
  })
})
