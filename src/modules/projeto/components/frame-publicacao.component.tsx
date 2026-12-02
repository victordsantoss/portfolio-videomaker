import type { ReactNode } from 'react'
import Image from 'next/image'

import { IndicadorAbrir } from '@/common/components/quadro/indicador-abrir.component'
import type { IPublicacaoModel } from '@/common/models/projeto.model'
import { cn } from '@/common/utils/classes.util'

interface IProps {
  publicacao: IPublicacaoModel
  sizes: string
  textos: {
    semImagem: string
    abreEmNovaAba: string
  }
  /** Legenda abaixo do frame (ex.: "Post 01 · Abrir no Instagram"). */
  legenda?: ReactNode
  ehPrioritario?: boolean
  className?: string
}

/**
 * Uma publicação como link próprio para o post original, em frame vertical (9:16).
 * O hover e o foco são só deste link: o frame sobe, aproxima e mostra o indicador de abrir.
 */
export function FramePublicacao({
  publicacao,
  sizes,
  textos,
  legenda,
  ehPrioritario = false,
  className,
}: Readonly<IProps>) {
  return (
    <a
      href={publicacao.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn('group relative block outline-offset-4', className)}
    >
      <span className="relative block aspect-[9/16] overflow-hidden bg-quadro transition-transform duration-500 ease-cinema motion-safe:group-hover:-translate-y-1.5 motion-safe:group-focus-visible:-translate-y-1.5">
        {publicacao.thumbnail ? (
          <Image
            src={publicacao.thumbnail.url}
            alt={publicacao.thumbnail.alt}
            fill
            preload={ehPrioritario}
            sizes={sizes}
            className="object-cover transition-transform duration-700 ease-cinema motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-visible:scale-[1.04]"
          />
        ) : (
          <span className="absolute inset-0 flex items-end border border-border p-3 text-muted-foreground text-sm">
            {textos.semImagem}
          </span>
        )}
        <IndicadorAbrir destino="externo" />
      </span>
      {legenda}
      <span className="sr-only">{textos.abreEmNovaAba}</span>
    </a>
  )
}
