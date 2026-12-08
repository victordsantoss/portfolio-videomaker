import { PlayIcon } from 'lucide-react'

import type { FormatoPublicacaoEnum, OrigemPublicacaoEnum } from '@/common/enums/projeto.enum'
import type { IPublicacaoModel } from '@/common/models/projeto.model'
import { cn } from '@/common/utils/classes.util'
import { formatarNumeroRolo } from '@/common/utils/numero.util'
import { identificarPublicacao } from '@/common/utils/publicacao.util'

import { FramePublicacao } from '../../../components/frame-publicacao.component'
import { origemDaPublicacao } from '../../../utils/onde-assistir.util'
import type { TTextosFrame } from '../../../utils/textos-frame.util'

interface IProps {
  tituloProjeto: string
  publicacoes: IPublicacaoModel[]
  /** Mostra em cada frame onde ele toca: útil só quando o trabalho mistura as duas origens. */
  mostrarOrigem: boolean
  className?: string
  textos: {
    titulo: string
    formatos: Record<FormatoPublicacaoEnum, string>
    origem: Record<Exclude<OrigemPublicacaoEnum, OrigemPublicacaoEnum.MISTA>, string>
    frame: TTextosFrame
  }
}

/**
 * As publicações do trabalho em frames verticais, na proporção original (9:16), em grade de duas
 * ou três colunas conforme a quantidade, para não sobrar frame órfão. Cada uma abre a prévia no
 * próprio site (vídeo local ou embed do Instagram), com o link para o post.
 */
export function PublicacoesProjeto({
  tituloProjeto,
  publicacoes,
  mostrarOrigem,
  className,
  textos,
}: Readonly<IProps>) {
  const emDuasColunas = publicacoes.length === 2 || publicacoes.length === 4

  return (
    <section aria-labelledby="publicacoes-titulo" className={cn('pb-10 md:pb-16', className)}>
      <h2 id="publicacoes-titulo" className="sr-only">
        {textos.titulo}
      </h2>
      <ul
        className={cn(
          'grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 md:gap-y-14',
          !emDuasColunas && 'sm:grid-cols-3',
        )}
      >
        {publicacoes.map((publicacao, indice) => {
          const rotulo = `${textos.formatos[publicacao.formato]} ${formatarNumeroRolo(indice + 1)}`
          return (
            <li key={identificarPublicacao(publicacao)} className={degrau(indice, emDuasColunas)}>
              <FramePublicacao
                publicacao={publicacao}
                titulo={`${tituloProjeto} · ${rotulo}`}
                ehPrioritario={indice < 2}
                sizes={
                  emDuasColunas
                    ? '(min-width: 92rem) 24rem, (min-width: 48rem) 28vw, 48vw'
                    : '(min-width: 92rem) 16rem, (min-width: 48rem) 18vw, (min-width: 40rem) 31vw, 48vw'
                }
                textos={textos.frame}
                legenda={
                  <span className="mt-3 flex items-baseline justify-between gap-3 text-sm">
                    <span className="numeros-tabulares">
                      {rotulo}
                      {mostrarOrigem ? (
                        <span className="text-muted-foreground">
                          {' · '}
                          {textos.origem[origemDaPublicacao(publicacao)]}
                        </span>
                      ) : null}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex shrink-0 items-center gap-1.5 text-muted-foreground transition-colors group-hover:text-foreground group-focus-visible:text-foreground"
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

/**
 * Degrau de cada frame: a coluna do meio (ou a par) desce um pouco, por translate, sem mexer no fluxo.
 * Em 3 colunas, um índice pode cair nas duas regras; o `cn` (tailwind-merge) deixa valer a última
 * (`sm:translate-y-12` sobre `sm:translate-y-0`).
 */
function degrau(indice: number, emDuasColunas: boolean): string {
  if (emDuasColunas) return indice % 2 === 1 ? 'translate-y-8 md:translate-y-16' : ''
  return cn(
    indice % 2 === 1 && 'translate-y-8 sm:translate-y-0',
    indice % 3 === 1 && 'sm:translate-y-12 md:translate-y-16',
  )
}
