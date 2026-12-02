import Image from 'next/image'
import Link from 'next/link'

import { IndicadorAbrir } from '@/common/components/quadro/indicador-abrir.component'

import type { IDestaqueHeroItem } from './hero.type'
import { VideoHero } from './video-hero.component'

interface IProps {
  destaque: IDestaqueHeroItem
  textos: {
    verTrabalho: string
    trabalhoPara: string
    pausar: string
    reproduzir: string
  }
}

/**
 * A imagem grande do hero: o frame (ou, quando houver, o vídeo) do trabalho em destaque, com a
 * legenda do cliente. Imagem e legenda levam ao trabalho; o botão de pausa do vídeo fica fora do link.
 */
export function MidiaHero({ destaque, textos }: Readonly<IProps>) {
  const { publicacao } = destaque

  return (
    <figure className="m-0">
      <div className="relative aspect-[4/5] overflow-hidden bg-quadro md:aspect-[3/4]">
        {publicacao.video ? (
          <VideoHero
            src={publicacao.video}
            poster={publicacao.thumbnail?.url}
            textos={{ pausar: textos.pausar, reproduzir: textos.reproduzir }}
          />
        ) : null}
        <Link href={destaque.href} className="group absolute inset-0 block outline-offset-[-3px]">
          {!publicacao.video && publicacao.thumbnail ? (
            <Image
              src={publicacao.thumbnail.url}
              alt={publicacao.thumbnail.alt}
              fill
              preload
              sizes="(min-width: 92rem) 36rem, (min-width: 48rem) 40vw, 100vw"
              className="object-cover transition-transform duration-700 ease-cinema motion-safe:animate-abrir-quadro motion-safe:group-hover:scale-[1.03] motion-safe:group-focus-visible:scale-[1.03]"
            />
          ) : null}
          <IndicadorAbrir destino="interno" />
          <span className="sr-only">
            {textos.verTrabalho}: {destaque.titulo}
          </span>
        </Link>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
        <span>
          <span className="text-muted-foreground">{textos.trabalhoPara}</span> {destaque.titulo}
        </span>
        <span className="text-muted-foreground">
          {[destaque.formato, destaque.data].filter(Boolean).join(' · ')}
        </span>
      </figcaption>
    </figure>
  )
}
