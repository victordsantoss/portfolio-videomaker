import { ArrowDownIcon, ArrowUpRightIcon } from 'lucide-react'
import Link from 'next/link'

import { buttonVariants } from '@/common/components/ui/button'
import type { IPerfilModel } from '@/common/models/perfil.model'
import { cn } from '@/common/utils/classes.util'

import type { IDestaqueHeroItem, ILinkCliente } from './hero.type'
import { MidiaHero } from './midia-hero.component'
import { TituloHero } from './titulo-hero.component'

interface IProps {
  nome: string
  especialidade: string
  hero: IPerfilModel['hero']
  destaque: IDestaqueHeroItem
  clientes: ILinkCliente[]
  orcamento: { href: string; ehExterno: boolean }
  hrefTrabalhos: string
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

/**
 * Abertura do site: uma imagem forte de um trabalho real ao lado do texto direto (quem é o profissional,
 * o que faz e para quem), o pedido de orçamento e os clientes como prova.
 */
export function SecaoHero({
  nome,
  especialidade,
  hero,
  destaque,
  clientes,
  orcamento,
  hrefTrabalhos,
  textos,
}: Readonly<IProps>) {
  return (
    <section
      aria-labelledby="hero-titulo"
      className="moldura grid gap-10 pt-6 pb-20 md:grid-cols-12 md:items-center md:gap-6 md:pt-10 md:pb-28"
    >
      <div className="min-w-0 md:col-span-5">
        <MidiaHero
          destaque={destaque}
          textos={{
            verTrabalho: textos.verTrabalho,
            trabalhoPara: textos.trabalhoPara,
            pausar: textos.pausar,
            reproduzir: textos.reproduzir,
          }}
        />
      </div>

      <div className="@container flex min-w-0 flex-col gap-8 md:col-span-7 md:pl-8 lg:pl-16">
        <p className="text-muted-foreground motion-safe:animate-surgir motion-safe:[animation-delay:200ms]">
          <span className="text-foreground">{nome}</span> · {especialidade}
        </p>
        {/* A fonte acompanha a largura da coluna: a linha mais longa mede ~12,9× o tamanho da fonte. */}
        <TituloHero linhas={hero.linhasTitulo} className="text-[clamp(1.25rem,7.5cqw,3.5rem)]" />

        <div className="flex flex-col gap-8 motion-safe:animate-surgir motion-safe:[animation-delay:700ms]">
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
                className="transition-transform duration-300 ease-cinema group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
                className="size-4 transition-transform group-hover:translate-y-0.5"
              />
            </a>
          </div>

          {clientes.length > 0 ? (
            <div className="border-border border-t pt-6">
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
