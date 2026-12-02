import { cn } from '@/common/utils/classes.util'

interface IProps {
  linhas: string[]
  className?: string
}

const ATRASO_INICIAL_MS = 350
const ATRASO_ENTRE_LINHAS_MS = 140

/** Nome do videomaker subindo linha a linha, como uma cartela de abertura. */
export function TituloHero({ linhas, className }: Readonly<IProps>) {
  return (
    <h1 id="hero-titulo" className={cn('titulo-cinema', className)}>
      {linhas.map((linha, indice) => (
        <span key={linha} className="block overflow-hidden pb-[0.06em]">
          <span
            className="block motion-safe:animate-subir-linha"
            style={{ animationDelay: `${ATRASO_INICIAL_MS + indice * ATRASO_ENTRE_LINHAS_MS}ms` }}
          >
            {linha}
          </span>
        </span>
      ))}
    </h1>
  )
}
