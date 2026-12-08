import { StarIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { Secao } from '@/common/components/pagina/secao.component'
import { cn } from '@/common/utils/classes.util'

import type { IDepoimentoItemModel } from '../../../domain/depoimento.model'
import { iniciaisDoNome } from '../../../utils/depoimentos.util'

interface IProps {
  titulo: string
  depoimentos: IDepoimentoItemModel[]
  textos: {
    /** Ex.: "Nota 5 de 5". */
    nota: (nota: number) => string
  }
}

const ESTRELAS = [1, 2, 3, 4, 5] as const

/** Depoimentos lado a lado como créditos; some sem depoimentos, e os de exemplo nunca vão a produção. */
export function SecaoDepoimentos({ titulo, depoimentos, textos }: Readonly<IProps>) {
  if (depoimentos.length === 0) return null

  return (
    <Secao id="depoimentos" titulo={titulo}>
      <ul className="grid gap-14 md:grid-cols-3 md:gap-6">
        {depoimentos.map((depoimento) => (
          <li key={`${depoimento.autor}-${depoimento.texto.slice(0, 24)}`}>
            <figure className="flex h-full flex-col border-border border-t pt-6">
              <Estrelas nota={depoimento.nota} rotulo={textos.nota(depoimento.nota)} />
              <blockquote className="titulo-secao mt-6 text-texto-apoio text-xl md:text-[1.375rem]">
                <p>“{depoimento.texto}”</p>
              </blockquote>
              <AutoriaDepoimento depoimento={depoimento} />
            </figure>
          </li>
        ))}
      </ul>
    </Secao>
  )
}

/** Cinco estrelas, preenchidas até a nota; a nota por extenso é o nome acessível. */
function Estrelas({ nota, rotulo }: Readonly<{ nota: number; rotulo: string }>) {
  return (
    <p role="img" aria-label={rotulo} className="flex gap-1">
      {ESTRELAS.map((estrela) => (
        <StarIcon
          key={estrela}
          aria-hidden="true"
          strokeWidth={1.25}
          className={cn('size-4 text-destaque', estrela <= nota ? 'fill-current' : 'opacity-40')}
        />
      ))}
    </p>
  )
}

/** Quem disse: foto (ou iniciais), nome, função e projeto, com link quando o projeto tem página. */
function AutoriaDepoimento({ depoimento }: Readonly<{ depoimento: IDepoimentoItemModel }>) {
  const projeto =
    depoimento.hrefProjeto && depoimento.projeto ? (
      <Link
        href={depoimento.hrefProjeto}
        className="underline-offset-4 transition-colors hover:text-destaque hover:underline"
      >
        {depoimento.projeto}
      </Link>
    ) : (
      depoimento.projeto
    )

  return (
    <figcaption className="mt-8 flex items-center gap-4 md:mt-auto md:pt-10">
      <AvatarDepoimento depoimento={depoimento} />
      <span className="min-w-0 text-sm">
        <span className="block text-foreground">{depoimento.autor}</span>
        <span className="block text-muted-foreground">
          {depoimento.funcao ? `${depoimento.funcao} · ` : null}
          {projeto}
        </span>
      </span>
    </figcaption>
  )
}

/** Foto redonda ou, sem foto, as iniciais. Decorativa: o nome vem ao lado. */
function AvatarDepoimento({ depoimento }: Readonly<{ depoimento: IDepoimentoItemModel }>) {
  if (depoimento.foto) {
    return (
      <Image
        src={depoimento.foto.url}
        alt=""
        width={48}
        height={48}
        className="size-12 shrink-0 rounded-full bg-quadro object-cover"
      />
    )
  }
  return (
    <span
      aria-hidden="true"
      className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-quadro text-muted-foreground text-sm"
    >
      {iniciaisDoNome(depoimento.autor)}
    </span>
  )
}
