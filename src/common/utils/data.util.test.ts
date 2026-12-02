import { describe, expect, it } from 'vitest'

import { formatarMesAno } from './data.util'

describe('formatarMesAno', () => {
  it('escreve mês e ano no idioma da página', () => {
    expect(formatarMesAno('2026-11-20', 'pt')).toBe('novembro de 2026')
    expect(formatarMesAno('2026-11-20', 'en')).toBe('November 2026')
  })

  it('não muda de mês no primeiro dia, qualquer que seja o fuso', () => {
    expect(formatarMesAno('2026-03-01', 'pt')).toBe('março de 2026')
  })
})
