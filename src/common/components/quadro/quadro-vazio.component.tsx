import { cn } from '../../utils/classes.util'

interface IProps {
  /** Texto curto no lugar da imagem (ex.: nome do trabalho ou "Imagem em breve"). */
  rotulo: string
  className?: string
}

/**
 * Lugar reservado para uma mídia que ainda não chegou: mesma proporção e fundo do Quadro,
 * com o rótulo discreto no canto, como a cartela de identificação de um plano.
 */
export function QuadroVazio({ rotulo, className }: Readonly<IProps>) {
  return (
    <div
      className={cn(
        'relative flex items-end overflow-hidden border border-border bg-quadro p-4 text-muted-foreground text-sm',
        className,
      )}
    >
      {rotulo}
    </div>
  )
}
