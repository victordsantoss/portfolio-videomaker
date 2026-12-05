'use client'

import { ArrowUpRightIcon, XIcon } from 'lucide-react'
import Image from 'next/image'

import { DialogClose, DialogContent, DialogTitle } from '@/common/components/ui/dialog'
import type { IPublicacaoModel } from '@/common/models/projeto.model'

export interface ITextosPreview {
  fechar: string
  indisponivel: string
  tituloIncorporacao: string
  abrirNoInstagram: string
  abreEmNovaAba: string
}

interface IProps {
  publicacao: IPublicacaoModel
  /** Nome do cliente e rótulo da publicação (ex.: "Isadora França · Reel 02"). */
  titulo: string
  textos: ITextosPreview
}

/** Altura do palco: cabe na tela com o rodapé, sem passar de um tamanho confortável no desktop. */
const ALTURA_PALCO = 'h-[min(78dvh,46rem)]'

/**
 * Conteúdo do modal de prévia, montado só quando ele abre. A fonte segue esta prioridade:
 * 1. o arquivo do vídeo (controles nativos: play, pausa, volume, tela cheia);
 * 2. o embed oficial do Instagram (perfil público), criado só agora, no clique;
 * 3. sem nenhum dos dois, a capa com um aviso. O link para o post fica sempre no rodapé.
 */
export function PreviewPublicacao({ publicacao, titulo, textos }: Readonly<IProps>) {
  return (
    <DialogContent
      classNameOverlay="bg-meia-noite/85"
      className="flex w-max max-w-[calc(100vw-1.5rem)] flex-col gap-3 text-geada"
    >
      <div className="flex items-center justify-between gap-4">
        <DialogTitle className="min-w-0 truncate font-normal text-sm">{titulo}</DialogTitle>
        <DialogClose
          aria-label={textos.fechar}
          className="-mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-geada/10"
        >
          <XIcon aria-hidden="true" strokeWidth={1.5} className="size-5" />
        </DialogClose>
      </div>

      <Palco publicacao={publicacao} titulo={titulo} textos={textos} />

      {publicacao.url ? (
        <a
          href={publicacao.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-11 items-center gap-1.5 self-start text-geada/80 text-sm transition-colors hover:text-geada"
        >
          {textos.abrirNoInstagram}
          <ArrowUpRightIcon
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-4 transition-transform duration-300 ease-cinema group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
          <span className="sr-only">{textos.abreEmNovaAba}</span>
        </a>
      ) : null}
    </DialogContent>
  )
}

function Palco({ publicacao, titulo, textos }: Readonly<IProps>) {
  if (publicacao.video) {
    return (
      // biome-ignore lint/a11y/useMediaCaption: vídeos dos clientes não têm legenda em arquivo; o áudio é ambiente/fala já legendada na imagem.
      <video
        src={publicacao.video}
        poster={publicacao.thumbnail?.url}
        controls
        autoPlay
        playsInline
        preload="metadata"
        className={`${ALTURA_PALCO} aspect-[9/16] max-w-full bg-black object-contain`}
      />
    )
  }

  if (publicacao.urlIncorporacao) {
    return (
      <iframe
        src={publicacao.urlIncorporacao}
        title={`${textos.tituloIncorporacao}: ${titulo}`}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className={`${ALTURA_PALCO} w-[min(26rem,calc(100vw-1.5rem))] bg-geada`}
      />
    )
  }

  return (
    <div className={`${ALTURA_PALCO} relative aspect-[9/16] max-w-full overflow-hidden bg-black`}>
      {publicacao.thumbnail ? (
        <Image
          src={publicacao.thumbnail.url}
          alt={publicacao.thumbnail.alt}
          fill
          sizes="26rem"
          className="object-cover opacity-40"
        />
      ) : null}
      <p className="absolute inset-x-0 bottom-0 p-5 text-sm">{textos.indisponivel}</p>
    </div>
  )
}
