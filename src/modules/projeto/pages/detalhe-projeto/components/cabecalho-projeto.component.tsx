import { ArrowLeftIcon } from 'lucide-react'
import Link from 'next/link'

import { formatarNumeroRolo } from '@/common/utils/numero.util'

interface IProps {
  titulo: string
  descricao?: string
  hrefVoltar: string
  /** Posição do trabalho na ordem do portfólio (ex.: 2 de 11). */
  posicao?: { atual: number; total: number }
  textos: {
    voltar: string
    /** Ex.: "Trabalho 2 de 11", para leitores de tela. */
    posicao: (atual: number, total: number) => string
  }
}

/** Abertura do detalhe: volta à lista, contador da série ("02 / 11") e o título do trabalho. */
export function CabecalhoProjeto({
  titulo,
  descricao,
  hrefVoltar,
  posicao,
  textos,
}: Readonly<IProps>) {
  return (
    <header className="moldura pt-10 pb-12 md:pt-16 md:pb-16">
      <div className="flex items-center justify-between gap-6">
        <Link
          href={hrefVoltar}
          className="group inline-flex items-center gap-2 py-2 text-muted-foreground text-sm transition-colors hover:text-foreground"
        >
          <ArrowLeftIcon
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-4 transition-transform duration-300 ease-cinema motion-safe:group-hover:-translate-x-1"
          />
          {textos.voltar}
        </Link>
        {posicao ? <ContadorSerie posicao={posicao} rotulo={textos.posicao} /> : null}
      </div>
      <h1 className="titulo-cinema mt-10 text-[clamp(2.75rem,9vw,8rem)] md:mt-14">{titulo}</h1>
      {descricao ? (
        <p className="mt-5 text-[1.125rem] text-muted-foreground md:mt-6 md:text-xl">{descricao}</p>
      ) : null}
    </header>
  )
}

/** "02 / 11" visível e, para leitores de tela, a frase por extenso. */
function ContadorSerie({
  posicao,
  rotulo,
}: Readonly<{
  posicao: { atual: number; total: number }
  rotulo: (atual: number, total: number) => string
}>) {
  return (
    <p className="numeros-tabulares text-muted-foreground text-sm">
      <span aria-hidden="true">
        <span className="text-foreground">{formatarNumeroRolo(posicao.atual)}</span> /{' '}
        {formatarNumeroRolo(posicao.total)}
      </span>
      <span className="sr-only">{rotulo(posicao.atual, posicao.total)}</span>
    </p>
  )
}
