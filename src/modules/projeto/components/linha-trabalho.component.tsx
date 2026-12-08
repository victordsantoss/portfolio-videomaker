import { ArrowRightIcon } from 'lucide-react'
import Link from 'next/link'

import type { FormatoPublicacaoEnum } from '@/common/enums/projeto.enum'
import type { IProjetoModel } from '@/common/models/projeto.model'
import { formatarNumeroRolo } from '@/common/utils/numero.util'
import { identificarPublicacao } from '@/common/utils/publicacao.util'

import type { TTextosFrame } from '../utils/textos-frame.util'
import { BlocoMaisPublicacoes } from './bloco-mais-publicacoes.component'
import { FramePublicacao } from './frame-publicacao.component'

interface IProps {
  projeto: IProjetoModel
  /** Posição na lista, exibida como numeração de rolo (01, 02...). */
  numero: number
  href: string
  meta: string
  /** Data já formatada no idioma da página (ex.: "novembro de 2026"). */
  data?: string
  textos: {
    verTrabalho: string
    /** Bloco do fim da tira quando há mais publicações (ex.: "+6"). */
    maisPublicacoes: (quantidade: number) => string
    /** Nome acessível desse bloco. */
    verTodasPublicacoes: (titulo: string, total: number) => string
    formatos: Record<FormatoPublicacaoEnum, string>
    frame: TTextosFrame
  }
}

/** Quantos espaços a tira tem; o restante fica na página do trabalho. */
const MAXIMO_FRAMES = 4

/**
 * Um cliente por linha, como uma folha de contato: a ficha à esquerda e os frames verticais
 * das publicações lado a lado. Cada peça é um link próprio, com a sua animação:
 * a ficha leva ao detalhe do trabalho e cada frame abre a prévia da publicação.
 */
export function LinhaTrabalho({ projeto, numero, href, meta, data, textos }: Readonly<IProps>) {
  const total = projeto.publicacoes.length
  // Quando sobram publicações, o último espaço vira o bloco "+N".
  const temMais = total > MAXIMO_FRAMES
  const frames = projeto.publicacoes.slice(0, temMais ? MAXIMO_FRAMES - 1 : MAXIMO_FRAMES)

  return (
    <article className="grid gap-6 border-border border-t py-8 md:grid-cols-12 md:gap-6 md:py-12">
      <Link
        href={href}
        className="group flex flex-col self-start outline-offset-4 md:col-span-4 md:self-stretch"
      >
        <span
          aria-hidden="true"
          className="numeros-tabulares text-muted-foreground text-sm transition-colors duration-500 group-hover:text-destaque group-focus-visible:text-destaque"
        >
          {formatarNumeroRolo(numero)}
        </span>
        <h3 className="titulo-secao mt-3 text-2xl transition-transform duration-500 ease-cinema md:mt-5 md:text-[2rem] motion-safe:group-hover:translate-x-1.5 motion-safe:group-focus-visible:translate-x-1.5">
          <span className="bg-[length:0%_1px] bg-linear-to-r bg-left-bottom bg-no-repeat from-current to-current pb-0.5 transition-[background-size] duration-500 ease-cinema group-hover:bg-[length:100%_1px] group-focus-visible:bg-[length:100%_1px]">
            {projeto.titulo}
          </span>
        </h3>
        {projeto.descricao ? (
          <span className="mt-2 text-muted-foreground">{projeto.descricao}</span>
        ) : null}
        <span className="numeros-tabulares mt-3 text-muted-foreground text-sm">
          {data ? `${data} · ${meta}` : meta}
        </span>
        {projeto.resumo ? (
          <span className="mt-4 line-clamp-3 max-w-sm text-[0.95rem] text-texto-apoio">
            {projeto.resumo}
          </span>
        ) : null}
        <span className="mt-5 inline-flex items-center gap-2 text-sm transition-colors group-hover:text-destaque group-focus-visible:text-destaque md:mt-auto md:pt-8">
          {textos.verTrabalho}
          <ArrowRightIcon
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-4 transition-transform duration-300 ease-cinema motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
          />
        </span>
      </Link>

      {/* Tira de frames: rola na horizontal no celular e vira uma grade de 4 nas telas largas. */}
      <ul className="-mx-5 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 pt-2 [scrollbar-width:none] md:col-span-8 md:mx-0 md:grid md:grid-cols-4 md:gap-3 md:overflow-visible md:px-0">
        {frames.map((publicacao, indice) => {
          const rotulo = `${textos.formatos[publicacao.formato]} ${formatarNumeroRolo(indice + 1)}`
          return (
            <li
              key={identificarPublicacao(publicacao)}
              className="w-[38%] shrink-0 snap-start sm:w-[28%] md:w-auto"
            >
              <FramePublicacao
                publicacao={publicacao}
                titulo={`${projeto.titulo} · ${rotulo}`}
                sizes="(min-width: 92rem) 15rem, (min-width: 48rem) 16vw, 38vw"
                textos={textos.frame}
                legenda={<span className="sr-only">{`${projeto.titulo}, ${rotulo}`}</span>}
              />
            </li>
          )
        })}
        {temMais ? (
          <li className="w-[38%] shrink-0 snap-start sm:w-[28%] md:w-auto">
            <BlocoMaisPublicacoes
              href={href}
              quantidade={textos.maisPublicacoes(total - frames.length)}
              rotulo={textos.verTodasPublicacoes(projeto.titulo, total)}
              textoVerTrabalho={textos.verTrabalho}
            />
          </li>
        ) : null}
      </ul>
    </article>
  )
}
