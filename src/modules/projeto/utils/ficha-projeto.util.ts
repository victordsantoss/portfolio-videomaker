import type { IDicionario } from '@/common/i18n/dicionario.type'
import type { TIdioma } from '@/common/i18n/idioma.constant'
import type { IProjetoModel } from '@/common/models/projeto.model'
import { criarLinkInstagram } from '@/common/utils/contato.util'
import { formatarMesAno } from '@/common/utils/data.util'

import type { IItemFichaModel } from '../domain/ficha-projeto.model'
import { resumirFormatos } from './formatos-projeto.util'

type TProjetoFicha = Pick<IProjetoModel, 'publicacoes' | 'data' | 'instagram'>

/** Ficha técnica do detalhe: publicações e formatos sempre; data e perfil só quando cadastrados. */
export function montarFichaProjeto(
  projeto: TProjetoFicha,
  idioma: TIdioma,
  textos: IDicionario,
): IItemFichaModel[] {
  const itens: IItemFichaModel[] = [
    { rotulo: textos.projeto.publicacoes, valor: String(projeto.publicacoes.length) },
    {
      rotulo: textos.projeto.formatos,
      valor: resumirFormatos(projeto.publicacoes, textos.projeto.contarFormato, ', '),
    },
  ]
  if (projeto.data) {
    itens.push({ rotulo: textos.projeto.data, valor: formatarMesAno(projeto.data, idioma) })
  }
  if (projeto.instagram) {
    itens.push({
      rotulo: textos.projeto.perfil,
      valor: `@${projeto.instagram}`,
      href: criarLinkInstagram(projeto.instagram),
      textoNovaAba: textos.contato.abreEmNovaAba,
    })
  }
  return itens
}
