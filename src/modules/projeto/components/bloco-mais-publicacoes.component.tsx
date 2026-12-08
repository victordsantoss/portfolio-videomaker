import { ArrowRightIcon } from 'lucide-react'
import Link from 'next/link'

interface IProps {
  href: string
  /** Texto grande do bloco (ex.: "+6"). */
  quantidade: string
  /** Nome acessível do link (ex.: "Isadora: ver as 9 publicações"). */
  rotulo: string
  textoVerTrabalho: string
}

/** Último espaço da tira quando sobram publicações: um frame tipográfico "+N" que leva ao trabalho. */
export function BlocoMaisPublicacoes({
  href,
  quantidade,
  rotulo,
  textoVerTrabalho,
}: Readonly<IProps>) {
  return (
    <Link
      href={href}
      className="group relative block aspect-[9/16] overflow-hidden border border-border bg-quadro outline-offset-4 transition-transform duration-500 ease-cinema motion-safe:hover:-translate-y-1.5 motion-safe:focus-visible:-translate-y-1.5"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 flex flex-col justify-between p-3 md:p-4"
      >
        <span className="titulo-cinema text-[2.25rem] text-foreground transition-colors duration-500 group-hover:text-destaque group-focus-visible:text-destaque md:text-[2.75rem]">
          {quantidade}
        </span>
        <span className="inline-flex items-center gap-2 text-muted-foreground text-sm transition-colors group-hover:text-foreground group-focus-visible:text-foreground">
          {textoVerTrabalho}
          <ArrowRightIcon
            strokeWidth={1.5}
            className="size-4 transition-transform duration-300 ease-cinema motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
          />
        </span>
      </span>
      <span className="sr-only">{rotulo}</span>
    </Link>
  )
}
