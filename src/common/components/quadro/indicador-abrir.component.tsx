import { ArrowRightIcon, ArrowUpRightIcon, PlayIcon } from 'lucide-react'

import { cn } from '../../utils/classes.util'

interface IProps {
  /**
   * `interno` leva a outra página do site; `externo` abre outro site (seta diagonal);
   * `reproduzir` abre a prévia da mídia no próprio site.
   */
  destino: 'interno' | 'externo' | 'reproduzir'
  className?: string
}

const ICONES = {
  interno: ArrowRightIcon,
  externo: ArrowUpRightIcon,
  reproduzir: PlayIcon,
} as const

/**
 * Camada sobre a mídia que aparece no hover ou foco do grupo pai: escurece o frame e mostra
 * um círculo com seta, no mesmo desenho do botão do player. Decorativa: o nome fica no link.
 */
export function IndicadorAbrir({ destino, className }: Readonly<IProps>) {
  const Icone = ICONES[destino]

  return (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 flex items-center justify-center bg-meia-noite/0 transition-colors duration-500 ease-cinema group-hover:bg-meia-noite/35 group-focus-visible:bg-meia-noite/35',
        className,
      )}
    >
      <span className="flex size-14 items-center justify-center rounded-full border border-geada/80 text-geada opacity-0 transition-[opacity,transform] duration-500 ease-cinema group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:scale-75 motion-safe:group-hover:scale-100 motion-safe:group-focus-visible:scale-100 md:size-16">
        <Icone
          strokeWidth={1.25}
          className={cn(
            'size-6 transition-transform duration-500 ease-cinema motion-safe:group-hover:translate-x-0.5',
            destino === 'reproduzir' && 'ml-0.5 fill-current',
          )}
        />
      </span>
    </span>
  )
}
