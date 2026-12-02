'use client'

import { type ReactNode, useEffect, useId, useRef, useState } from 'react'
import { ChevronDownIcon } from 'lucide-react'

import { cn } from '@/common/utils/classes.util'

interface IProps {
  /** Os itens (`<li>`) que ficam guardados até o visitante pedir. */
  children: ReactNode
  textos: {
    verMais: string
    verMenos: string
  }
}

/**
 * O restante dos trabalhos, fechado por padrão. O conteúdo já vem renderizado do servidor (está no
 * HTML para buscadores); o botão só mostra ou esconde. Ao abrir pelo botão, o foco vai para o
 * primeiro trabalho revelado, para quem navega pelo teclado seguir de onde parou.
 */
export function TrabalhosExpansiveis({ children, textos }: Readonly<IProps>) {
  const [aberto, setAberto] = useState(false)
  const [focarAoAbrir, setFocarAoAbrir] = useState(false)
  const idLista = useId()
  const refLista = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!aberto || !focarAoAbrir) return
    refLista.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: false })
    setFocarAoAbrir(false)
  }, [aberto, focarAoAbrir])

  return (
    <>
      <ul id={idLista} ref={refLista} hidden={!aberto} className="motion-safe:animate-surgir">
        {children}
      </ul>
      <div className="border-border border-t pt-8 md:pt-10">
        <button
          type="button"
          aria-expanded={aberto}
          aria-controls={idLista}
          onClick={() => {
            setFocarAoAbrir(!aberto)
            setAberto((valor) => !valor)
          }}
          className="group inline-flex min-h-11 items-center gap-3 text-sm"
        >
          <span className="border-foreground border-b pb-1 transition-colors group-hover:border-destaque group-hover:text-destaque">
            {aberto ? textos.verMenos : textos.verMais}
          </span>
          <ChevronDownIcon
            aria-hidden="true"
            strokeWidth={1.5}
            className={cn(
              'size-4 transition-transform duration-300 ease-cinema',
              aberto ? 'rotate-180' : 'group-hover:translate-y-0.5',
            )}
          />
        </button>
      </div>
    </>
  )
}
