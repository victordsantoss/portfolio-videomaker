import { describe, expect, it } from 'vitest'

import { FormatoPublicacaoEnum } from '../enums/projeto.enum'
import { obterDicionario } from './dicionario.util'
import { IDIOMAS } from './idioma.constant'

/** Lista os caminhos de todas as folhas de um objeto, para comparar a estrutura dos idiomas. */
function listarChaves(objeto: object, prefixo = ''): string[] {
  return Object.entries(objeto).flatMap(([chave, valor]) =>
    typeof valor === 'object' && valor !== null
      ? listarChaves(valor, `${prefixo}${chave}.`)
      : [`${prefixo}${chave}`],
  )
}

describe('obterDicionario', () => {
  it('conta publicações e formatos no singular e no plural', () => {
    const { projeto } = obterDicionario('pt')
    expect(projeto.contarPublicacoes(1)).toBe('1 publicação')
    expect(projeto.contarPublicacoes(4)).toBe('4 publicações')
    expect(projeto.contarFormato(FormatoPublicacaoEnum.REEL, 1)).toBe('1 reel')
    expect(projeto.contarFormato(FormatoPublicacaoEnum.POST, 3)).toBe('3 posts')
    expect(projeto.contarFormato(FormatoPublicacaoEnum.VIDEO, 3)).toBe('3 vídeos')
  })

  it('devolve o dicionário do idioma pedido', () => {
    expect(obterDicionario('pt').navegacao.trabalhos).toBe('Trabalhos')
    expect(obterDicionario('en').navegacao.trabalhos).toBe('Work')
  })

  it('mantém as mesmas chaves em todos os idiomas', () => {
    const [referencia, ...outros] = IDIOMAS.map((idioma) => listarChaves(obterDicionario(idioma)))
    for (const chaves of outros) expect(chaves).toEqual(referencia)
  })

  it('não deixa textos vazios', () => {
    for (const idioma of IDIOMAS) {
      const textos = Object.values(obterDicionario(idioma).formatosPublicacao)
      expect(textos).toHaveLength(Object.keys(FormatoPublicacaoEnum).length)
      expect(textos.every((texto) => texto.trim().length > 0)).toBe(true)
    }
  })
})
