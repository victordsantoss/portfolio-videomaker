'use client'

import { useEffect, useRef, useState } from 'react'
import { PauseIcon, PlayIcon } from 'lucide-react'

interface IProps {
  src: string
  poster?: string
  textos: {
    pausar: string
    reproduzir: string
  }
}

/**
 * Vídeo do destaque: mudo, em loop, tocando sozinho como uma imagem em movimento. Tem botão de
 * pausa (exigência para movimento de mais de 5 s) e não toca sozinho com movimento reduzido.
 */
export function VideoHero({ src, poster, textos }: Readonly<IProps>) {
  const refVideo = useRef<HTMLVideoElement>(null)
  const [pausado, setPausado] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPausado(true)
  }, [])

  useEffect(() => {
    const video = refVideo.current
    if (!video) return
    if (pausado) video.pause()
    else video.play().catch(() => setPausado(true))
  }, [pausado])

  return (
    <>
      <video
        ref={refVideo}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 size-full object-cover"
      />
      <button
        type="button"
        aria-label={pausado ? textos.reproduzir : textos.pausar}
        aria-pressed={pausado}
        onClick={() => setPausado((valor) => !valor)}
        className="absolute right-3 bottom-3 z-10 inline-flex size-11 items-center justify-center rounded-full bg-meia-noite/60 text-geada transition-colors hover:bg-meia-noite/80"
      >
        {pausado ? (
          <PlayIcon aria-hidden="true" strokeWidth={1.5} className="size-4" />
        ) : (
          <PauseIcon aria-hidden="true" strokeWidth={1.5} className="size-4" />
        )}
      </button>
    </>
  )
}
