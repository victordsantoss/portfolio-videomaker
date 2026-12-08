import Image from 'next/image'
import Link from 'next/link'

import { IndicadorAbrir } from '@/common/components/quadro/indicador-abrir.component'
import { cn } from '@/common/utils/classes.util'

import type { IDestaqueHeroItem } from './hero.type'
import { VideoHero } from './video-hero.component'

interface IProps {
  destaque: IDestaqueHeroItem
  /** Posição no tríptico: escalona a entrada de cada frame. */
  indice: number
  /** Só o primeiro frame é pré-carregado: é a maior imagem da primeira dobra. */
  ehPrioritario: boolean
  /** Só um frame pode tocar vídeo, para nunca haver dois vídeos ao mesmo tempo. */
  podeTocarVideo: boolean
  className?: string
  textos: {
    verTrabalho: string
    trabalhoPara: string
    pausar: string
    reproduzir: string
  }
}

const ATRASO_INICIAL_MS = 450
const ATRASO_ENTRE_FRAMES_MS = 160

/** Frame 9:16 do tríptico, com legenda e link ao trabalho; a pausa do vídeo fica fora do link. */
export function FrameHero({
  destaque,
  indice,
  ehPrioritario,
  podeTocarVideo,
  className,
  textos,
}: Readonly<IProps>) {
  const { publicacao } = destaque
  const temVideo = podeTocarVideo && Boolean(publicacao.video)

  return (
    <figure className={cn('m-0 min-w-0', className)}>
      <div className="relative aspect-[9/16] overflow-hidden bg-quadro">
        {temVideo && publicacao.video ? (
          <VideoHero
            src={publicacao.video}
            poster={publicacao.thumbnail?.url}
            textos={{ pausar: textos.pausar, reproduzir: textos.reproduzir }}
          />
        ) : null}
        <Link href={destaque.href} className="group absolute inset-0 block outline-offset-[-3px]">
          {!temVideo && publicacao.thumbnail ? (
            <Image
              src={publicacao.thumbnail.url}
              alt={publicacao.thumbnail.alt}
              fill
              preload={ehPrioritario}
              sizes="(min-width: 92rem) 16rem, (min-width: 48rem) 18vw, 31vw"
              style={{ animationDelay: `${ATRASO_INICIAL_MS + indice * ATRASO_ENTRE_FRAMES_MS}ms` }}
              className="object-cover transition-transform duration-700 ease-cinema motion-safe:animate-abrir-quadro motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-visible:scale-[1.04]"
            />
          ) : null}
          <IndicadorAbrir destino="interno" />
          <span className="sr-only">
            {textos.verTrabalho}: {destaque.titulo}
          </span>
        </Link>
      </div>
      <figcaption className="mt-2.5 text-xs leading-snug md:mt-3 md:text-sm">
        <span className="block">
          <span className="text-muted-foreground">{textos.trabalhoPara}</span> {destaque.titulo}
        </span>
        <span className="mt-0.5 hidden text-muted-foreground sm:block">
          {[destaque.formato, destaque.data].filter(Boolean).join(' · ')}
        </span>
      </figcaption>
    </figure>
  )
}
