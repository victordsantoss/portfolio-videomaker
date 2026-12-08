import { describe, expect, it } from 'vitest'
import { z } from 'zod'

import {
  filtrarExemplos,
  imagemConteudoSchema,
  localizar,
  localizarTexto,
  textoLocalizadoSchema,
  validarConteudo,
} from './conteudo.util'

describe('localizar', () => {
  it('devolve o texto do idioma pedido', () => {
    expect(localizar({ pt: 'Olá', en: 'Hello' }, 'en')).toBe('Hello')
  })
})

describe('localizarTexto', () => {
  it('aceita texto fixo ou localizado', () => {
    expect(localizarTexto('Academia WorldGym', 'en')).toBe('Academia WorldGym')
    expect(localizarTexto({ pt: 'Olá', en: 'Hello' }, 'pt')).toBe('Olá')
  })
})

describe('imagemConteudoSchema', () => {
  const alt = { pt: 'Imagem', en: 'Image' }

  it('aceita URL absoluta ou caminho de public/', () => {
    expect(imagemConteudoSchema.safeParse({ url: 'https://exemplo.com/a.jpg', alt }).success).toBe(
      true,
    )
    expect(imagemConteudoSchema.safeParse({ url: '/trabalhos/a.jpg', alt }).success).toBe(true)
  })

  it('recusa caminhos relativos ou sem barra inicial', () => {
    expect(imagemConteudoSchema.safeParse({ url: 'trabalhos/a.jpg', alt }).success).toBe(false)
    expect(imagemConteudoSchema.safeParse({ url: '//exemplo.com/a.jpg', alt }).success).toBe(false)
  })
})

describe('textoLocalizadoSchema', () => {
  it('exige texto em todos os idiomas', () => {
    expect(textoLocalizadoSchema.safeParse({ pt: 'Olá' }).success).toBe(false)
    expect(textoLocalizadoSchema.safeParse({ pt: 'Olá', en: ' ' }).success).toBe(false)
  })
})

describe('validarConteudo', () => {
  const schema = z.object({ ano: z.number() })

  it('devolve os dados quando são válidos', () => {
    expect(validarConteudo(schema, { ano: 2025 }, 'teste.json')).toEqual({ ano: 2025 })
  })

  it('lança um erro com a origem quando são inválidos', () => {
    expect(() => validarConteudo(schema, { ano: 'x' }, 'teste.json')).toThrow(/teste\.json/)
  })
})

describe('filtrarExemplos', () => {
  const itens = [
    { nome: 'Real', ehExemplo: false },
    { nome: 'Exemplo', ehExemplo: true },
  ]

  it('tira os exemplos fora do desenvolvimento', () => {
    expect(filtrarExemplos(itens, false).map((item) => item.nome)).toEqual(['Real'])
  })

  it('mantém os exemplos no desenvolvimento', () => {
    expect(filtrarExemplos(itens, true)).toHaveLength(2)
  })
})
