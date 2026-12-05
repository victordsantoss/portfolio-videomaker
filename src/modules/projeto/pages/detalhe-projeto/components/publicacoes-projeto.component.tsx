import { PlayIcon } from 'lucide-react'

import type { FormatoPublicacaoEnum } from '@/common/enums/projeto.enum'
import type { IPublicacaoModel } from '@/common/models/projeto.model'
import { identificarPublicacao } from '@/common/utils/publicacao.util'

import { FramePublicacao } from '../../../components/frame-publicacao.component'
import type { TTextosFrame } from '../../../utils/textos-frame.util'

interface IProps {
  tituloProjeto: string
  publicacoes: IPublicacaoModel[]
  textos: {
    titulo: string
    formatos: Record<FormatoPublicacaoEnum, string>
    frame: TTextosFrame
  }
}

/**
 * As publicações do trabalho em frames verticais, na proporção original (9:16).
 * Cada uma abre a prévia no próprio site (vídeo local ou embed do Instagram), com o link para o post.
 */
export function PublicacoesProjeto({ tituloProjeto, publicacoes, textos }: Readonly<IProps>) {
  return (
    <section aria-labelledby="publicacoes-titulo" className="moldura pb-24 md:pb-32">
      <h2 id="publicacoes-titulo" className="sr-only">
        {textos.titulo}
      </h2>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 md:gap-x-6 md:gap-y-14 lg:grid-cols-4">
        {publicacoes.map((publicacao, indice) => {
          const rotulo = `${textos.formatos[publicacao.formato]} ${String(indice + 1).padStart(2, '0')}`
          return (
            <li key={identificarPublicacao(publicacao)}>
              <FramePublicacao
                publicacao={publicacao}
                titulo={`${tituloProjeto} · ${rotulo}`}
                ehPrioritario={indice < 2}
                sizes="(min-width: 92rem) 20rem, (min-width: 64rem) 23vw, (min-width: 40rem) 31vw, 48vw"
                textos={textos.frame}
                legenda={
                  <span className="mt-3 flex items-center justify-between gap-3 text-sm">
                    <span className="numeros-tabulares">{rotulo}</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors group-hover:text-foreground group-focus-visible:text-foreground"
                    >
                      {textos.frame.abrir}
                      <PlayIcon strokeWidth={1.5} className="size-3.5" />
                    </span>
                  </span>
                }
              />
            </li>
          )
        })}
      </ul>
    </section>
  )
}
