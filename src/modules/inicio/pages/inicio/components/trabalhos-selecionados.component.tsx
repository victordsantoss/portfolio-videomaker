import { Secao } from '@/common/components/pagina/secao.component'
import type { IDicionario } from '@/common/i18n/dicionario.type'
import type { TIdioma } from '@/common/i18n/idioma.constant'
import type { IProjetoModel } from '@/common/models/projeto.model'
import { cn } from '@/common/utils/classes.util'
import { formatarMesAno } from '@/common/utils/data.util'
import { Ancoras } from '@/common/utils/rotas.util'
import {
  LinhaTrabalho,
  montarTextosFrame,
  ProjetoPaginas,
  resumirFormatos,
} from '@/modules/projeto'

import { TrabalhosExpansiveis } from './trabalhos-expansiveis.component'

interface IProps {
  idioma: TIdioma
  projetos: IProjetoModel[]
  textos: IDicionario
}

/**
 * Trabalhos agrupados por cliente, na ordem de src/content/projetos.json. Os marcados com
 * `ehDestaque` aparecem de cara; o restante fica atrás do botão "Ver mais trabalhos".
 * Sem nenhum destaque marcado, mostra todos.
 */
export function TrabalhosSelecionados({ idioma, projetos, textos }: Readonly<IProps>) {
  const temDestaque = projetos.some((projeto) => projeto.ehDestaque)
  const visiveis = temDestaque ? projetos.filter((projeto) => projeto.ehDestaque) : projetos
  const demais = temDestaque ? projetos.filter((projeto) => !projeto.ehDestaque) : []

  const linha = (projeto: IProjetoModel, numero: number) => (
    <li key={projeto.slug}>
      <LinhaTrabalho
        projeto={projeto}
        numero={numero}
        href={ProjetoPaginas.detalhe(idioma, projeto.slug)}
        meta={resumirFormatos(projeto.publicacoes, textos.projeto.contarFormato)}
        data={projeto.data ? formatarMesAno(projeto.data, idioma) : undefined}
        textos={{
          verTrabalho: textos.inicio.verProjeto,
          maisPublicacoes: textos.projeto.maisPublicacoes,
          verTodasPublicacoes: textos.projeto.verTodasPublicacoes,
          formatos: textos.formatosPublicacao,
          frame: montarTextosFrame(textos),
        }}
      />
    </li>
  )

  return (
    <Secao id={Ancoras.TRABALHOS} titulo={textos.inicio.trabalhos}>
      {/* Sem o botão, a lista fecha com a própria borda; com ele, quem fecha é a barra do botão. */}
      <ul className={cn(demais.length === 0 && 'border-border border-b')}>
        {visiveis.map((projeto, indice) => linha(projeto, indice + 1))}
      </ul>
      {demais.length > 0 ? (
        <TrabalhosExpansiveis
          textos={{
            verMais: textos.inicio.verMaisTrabalhos(demais.length),
            verMenos: textos.inicio.verMenosTrabalhos,
          }}
        >
          {demais.map((projeto, indice) => linha(projeto, visiveis.length + indice + 1))}
        </TrabalhosExpansiveis>
      ) : null}
    </Secao>
  )
}
