import { describe, expect, it } from 'vitest'

import { gerarMetadadosInicio } from './inicio-metadados.util'

const DADOS = {
  idioma: 'pt' as const,
  nome: 'Matheus dos Santos Lucas',
  especialidade: 'Videomaker',
  descricao: 'Portfólio.',
  imagem: { url: '/trabalhos/a/frame.jpg', alt: 'Frame' },
}

describe('gerarMetadadosInicio', () => {
  it('usa nome e especialidade como título absoluto', () => {
    expect(gerarMetadadosInicio(DADOS).title).toEqual({
      absolute: 'Matheus dos Santos Lucas, videomaker',
    })
  })

  it('aponta canonical e hreflang para a página inicial de cada idioma', () => {
    expect(gerarMetadadosInicio(DADOS).alternates).toEqual({
      canonical: '/pt',
      languages: { 'pt-BR': '/pt', en: '/en', 'x-default': '/pt' },
    })
  })

  it('declara o locale do Open Graph', () => {
    expect(gerarMetadadosInicio({ ...DADOS, idioma: 'en' }).openGraph).toMatchObject({
      locale: 'en_US',
      alternateLocale: ['pt_BR'],
    })
  })

  it('usa a imagem informada no Open Graph e omite quando não há', () => {
    expect(JSON.stringify(gerarMetadadosInicio(DADOS).openGraph)).toContain(
      '/trabalhos/a/frame.jpg',
    )
    expect(gerarMetadadosInicio({ ...DADOS, imagem: undefined }).openGraph).not.toHaveProperty(
      'images.0',
    )
  })
})
