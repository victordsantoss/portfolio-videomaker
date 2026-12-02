import { describe, expect, it } from 'vitest'

import { FormatoPublicacaoEnum } from '@/common/enums/projeto.enum'
import { obterDicionario } from '@/common/i18n/dicionario.util'
import type { IProjetoModel } from '@/common/models/projeto.model'

import { gerarMetadadosProjeto } from './projeto-metadados.util'

const PROJETO: IProjetoModel = {
  slug: 'isadora-franca',
  titulo: 'Isadora França',
  descricao: 'Lawyer, professor and speaker',
  capa: { url: '/trabalhos/isadora-franca/a.jpg', alt: 'Woman at a microphone' },
  publicacoes: [
    { url: 'https://www.instagram.com/p/a/', formato: FormatoPublicacaoEnum.POST },
    { url: 'https://www.instagram.com/p/b/', formato: FormatoPublicacaoEnum.POST },
  ],
  registros: [],
  creditos: [],
  ehDestaque: true,
}

describe('gerarMetadadosProjeto', () => {
  it('usa o título e monta a descrição com o que se sabe do trabalho', () => {
    const metadados = gerarMetadadosProjeto(PROJETO, 'en', obterDicionario('en'))
    expect(metadados.title).toBe('Isadora França')
    expect(metadados.description).toBe('Lawyer, professor and speaker. 2 posts')
  })

  it('prefere o resumo quando há um', () => {
    const metadados = gerarMetadadosProjeto(
      { ...PROJETO, resumo: 'Resumo.' },
      'pt',
      obterDicionario('pt'),
    )
    expect(metadados.description).toBe('Resumo.')
  })

  it('aponta canonical e hreflang para o detalhe em cada idioma', () => {
    expect(gerarMetadadosProjeto(PROJETO, 'en', obterDicionario('en')).alternates).toMatchObject({
      canonical: '/en/projetos/isadora-franca',
      languages: { 'pt-BR': '/pt/projetos/isadora-franca' },
    })
  })

  it('usa a capa no Open Graph', () => {
    const { openGraph } = gerarMetadadosProjeto(PROJETO, 'pt', obterDicionario('pt'))
    expect(openGraph).toMatchObject({ locale: 'pt_BR', alternateLocale: ['en_US'] })
    expect(JSON.stringify(openGraph)).toContain('/trabalhos/isadora-franca/a.jpg')
  })
})
