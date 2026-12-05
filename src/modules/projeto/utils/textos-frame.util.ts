import type { IDicionario } from '@/common/i18n/dicionario.type'

/** Textos do frame de publicação e do seu modal de prévia, tirados do dicionário do idioma. */
export function montarTextosFrame(textos: IDicionario) {
  return {
    semImagem: textos.projeto.semImagem,
    abrir: textos.preview.abrir,
    fechar: textos.preview.fechar,
    indisponivel: textos.preview.indisponivel,
    tituloIncorporacao: textos.preview.tituloIncorporacao,
    abrirNoInstagram: textos.projeto.abrirNoInstagram,
    abreEmNovaAba: textos.contato.abreEmNovaAba,
  }
}

export type TTextosFrame = ReturnType<typeof montarTextosFrame>
