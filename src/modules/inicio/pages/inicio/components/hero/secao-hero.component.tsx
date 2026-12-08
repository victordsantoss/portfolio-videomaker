import { ArrowDownIcon, ArrowUpRightIcon } from 'lucide-react'
import Link from 'next/link'

import { buttonVariants } from '@/common/components/ui/button'
import type { IPerfilModel } from '@/common/models/perfil.model'
import { cn } from '@/common/utils/classes.util'

import { FrameHero } from './frame-hero.component'
import type { IDestaqueHeroItem, ILinkCliente } from './hero.type'
import { TituloHero } from './titulo-hero.component'

interface IProps {
  nome: string
  especialidade: string
  hero: IPerfilModel['hero']
  /** Publicações de hero.destaques, na ordem do perfil; o tríptico mostra até três. */
  destaques: IDestaqueHeroItem[]
  clientes: ILinkCliente[]
  /** "Pedir orçamento" (WhatsApp ou âncora do contato) e "Ver trabalhos". */
  acoes: {
    orcamento: { href: string; ehExterno: boolean }
    hrefTrabalhos: string
  }
  textos: {
    pedirOrcamento: string
    trabalhoPara: string
    verTrabalhos: string
    clientes: string
    verTrabalho: string
    abreEmNovaAba: string
    pausar: string
    reproduzir: string
  }
}

/** Quantos frames cabem no tríptico. */
const MAXIMO_FRAMES = 3

/** Degraus do tríptico: cada frame desce um pouco mais, como uma tira de filme na diagonal. */
const DEGRAUS = ['', 'mt-8 md:mt-16', 'mt-16 md:mt-32'] as const

/**
 * Abertura do site em duas camadas. Em cima, a cartela: quem é o profissional e o título em
 * largura total. Embaixo, o tríptico com publicações reais de trabalhos ao lado do texto direto,
 * do pedido de orçamento e dos clientes como créditos.
 */
export function SecaoHero({
  nome,
  especialidade,
  hero,
  destaques,
  clientes,
  acoes,
  textos,
}: Readonly<IProps>) {
  const { orcamento, hrefTrabalhos } = acoes
  const frames = destaques.slice(0, MAXIMO_FRAMES)

  return (
    <section aria-labelledby="hero-titulo" className="moldura pt-8 pb-20 md:pt-12 md:pb-28">
      <p className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-muted-foreground motion-safe:animate-surgir motion-safe:[animation-delay:200ms]">
        <span>
          <span className="text-foreground">{nome}</span> · {especialidade}
        </span>
        {hero.local ? <span className="text-sm">{hero.local}</span> : null}
      </p>

      {/* A fonte acompanha a largura total: a linha mais longa mede ~12,5× o tamanho da fonte. */}
      <div className="@container mt-6 md:mt-8">
        <TituloHero linhas={hero.linhasTitulo} className="text-[clamp(1.25rem,7.4cqw,6rem)]" />
      </div>

      <div className="mt-10 grid gap-12 border-border border-t pt-8 md:mt-12 md:grid-cols-12 md:gap-6 md:pt-10">
        {/* O tríptico vem antes no HTML: no celular, as imagens aparecem logo depois do título. */}
        <div className="grid grid-cols-3 items-start gap-3 md:col-span-7 md:col-start-6 md:row-start-1 md:gap-5 lg:pl-6">
          {frames.map((destaque, indice) => (
            <FrameHero
              key={destaque.href}
              destaque={destaque}
              indice={indice}
              ehPrioritario={indice === 0}
              podeTocarVideo={indice === 0}
              className={DEGRAUS[indice]}
              textos={{
                verTrabalho: textos.verTrabalho,
                trabalhoPara: textos.trabalhoPara,
                pausar: textos.pausar,
                reproduzir: textos.reproduzir,
              }}
            />
          ))}
        </div>

        <div className="flex min-w-0 flex-col gap-8 motion-safe:animate-surgir motion-safe:[animation-delay:700ms] md:col-span-5 md:row-start-1 md:pr-6">
          <p className="max-w-xl text-[1.125rem] text-texto-apoio md:text-xl">{hero.subtitulo}</p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={orcamento.href}
              {...(orcamento.ehExterno ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={cn(buttonVariants(), 'group h-11 gap-2 rounded-md px-5 text-sm')}
            >
              {textos.pedirOrcamento}
              <ArrowUpRightIcon
                aria-hidden="true"
                strokeWidth={1.5}
                className="transition-transform duration-300 ease-cinema motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
              {orcamento.ehExterno ? <span className="sr-only">{textos.abreEmNovaAba}</span> : null}
            </a>
            <a
              href={hrefTrabalhos}
              className="group inline-flex min-h-11 items-center gap-2 text-muted-foreground text-sm transition-colors hover:text-foreground"
            >
              {textos.verTrabalhos}
              <ArrowDownIcon
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-4 transition-transform motion-safe:group-hover:translate-y-0.5"
              />
            </a>
          </div>

          {clientes.length > 0 ? (
            <div className="border-border border-t pt-6 md:mt-auto">
              <h2 className="text-muted-foreground text-sm">{textos.clientes}</h2>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {clientes.map((cliente) => (
                  <li key={cliente.href}>
                    <Link
                      href={cliente.href}
                      className="text-sm underline-offset-4 transition-colors hover:text-destaque hover:underline"
                    >
                      {cliente.titulo}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
