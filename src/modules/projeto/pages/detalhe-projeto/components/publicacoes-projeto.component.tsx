import { ArrowUpRightIcon } from 'lucide-react'

import type { FormatoPublicacaoEnum } from '@/common/enums/projeto.enum'
import type { IPublicacaoModel } from '@/common/models/projeto.model'

import { FramePublicacao } from '../../../components/frame-publicacao.component'

interface IProps {
  publicacoes: IPublicacaoModel[]
  textos: {
    titulo: string
    abrirNoInstagram: string
    abreEmNovaAba: string
    semImagem: string
    formatos: Record<FormatoPublicacaoEnum, string>
  }
}

/**
 * As publicações do trabalho em frames verticais, na proporção original (9:16).
 * Cada uma leva ao post no Instagram: o site não incorpora o player de terceiros.
 */
export function PublicacoesProjeto({ publicacoes, textos }: Readonly<IProps>) {
  return (
    <section aria-labelledby="publicacoes-titulo" className="moldura pb-24 md:pb-32">
      <h2 id="publicacoes-titulo" className="sr-only">
        {textos.titulo}
      </h2>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 md:gap-x-6 md:gap-y-14 lg:grid-cols-4">
        {publicacoes.map((publicacao, indice) => {
          const rotulo = `${textos.formatos[publicacao.formato]} ${String(indice + 1).padStart(2, '0')}`
          return (
            <li key={publicacao.url}>
              <FramePublicacao
                publicacao={publicacao}
                ehPrioritario={indice < 2}
                sizes="(min-width: 92rem) 20rem, (min-width: 64rem) 23vw, (min-width: 40rem) 31vw, 48vw"
                textos={{ semImagem: textos.semImagem, abreEmNovaAba: textos.abreEmNovaAba }}
                legenda={
                  <span className="mt-3 flex items-center justify-between gap-3 text-sm">
                    <span className="numeros-tabulares">{rotulo}</span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground transition-colors group-hover:text-foreground group-focus-visible:text-foreground">
                      <span className="hidden sm:inline">{textos.abrirNoInstagram}</span>
                      <span className="sm:hidden">Instagram</span>
                      <ArrowUpRightIcon
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="size-4 transition-transform duration-300 ease-cinema group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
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
