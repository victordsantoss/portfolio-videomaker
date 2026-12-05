'use client'

import type { ReactNode } from 'react'
import { PlayIcon } from 'lucide-react'
import Image from 'next/image'

import { IndicadorAbrir } from '@/common/components/quadro/indicador-abrir.component'
import { Dialog, DialogTrigger } from '@/common/components/ui/dialog'
import { FormatoPublicacaoEnum } from '@/common/enums/projeto.enum'
import type { IPublicacaoModel } from '@/common/models/projeto.model'
import { cn } from '@/common/utils/classes.util'

import { type ITextosPreview, PreviewPublicacao } from './preview-publicacao.component'

interface IProps {
  publicacao: IPublicacaoModel
  /** Título do modal: cliente e rótulo da publicação (ex.: "Isadora França · Reel 02"). */
  titulo: string
  sizes: string
  textos: ITextosPreview & {
    semImagem: string
    /** Nome acessível da ação (ex.: "Ver prévia"). */
    abrir: string
  }
  /** Legenda abaixo do frame (ex.: "Reel 01 · Ver prévia"). */
  legenda?: ReactNode
  ehPrioritario?: boolean
  className?: string
}

const FORMATOS_EM_VIDEO = new Set([FormatoPublicacaoEnum.REEL, FormatoPublicacaoEnum.VIDEO])

/**
 * Uma publicação em frame vertical (9:16) que abre a prévia no próprio site, em modal.
 * Reels e vídeos levam um selo de play sempre visível; o hover e o foco são só deste frame.
 */
export function FramePublicacao({
  publicacao,
  titulo,
  sizes,
  textos,
  legenda,
  ehPrioritario = false,
  className,
}: Readonly<IProps>) {
  return (
    <Dialog>
      <DialogTrigger
        className={cn('group relative block w-full text-left outline-offset-4', className)}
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
          {FORMATOS_EM_VIDEO.has(publicacao.formato) ? (
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-2 inline-flex size-7 items-center justify-center rounded-full bg-meia-noite/60 text-geada transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0"
            >
              <PlayIcon strokeWidth={1.5} className="ml-px size-3 fill-current" />
            </span>
          ) : null}
          <IndicadorAbrir destino="reproduzir" />
        </span>
        {legenda}
        <span className="sr-only">{textos.abrir}</span>
      </DialogTrigger>
      <PreviewPublicacao publicacao={publicacao} titulo={titulo} textos={textos} />
    </Dialog>
  )
}
