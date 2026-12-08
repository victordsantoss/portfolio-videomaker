import { Secao } from '@/common/components/pagina/secao.component'
import type { IItemTextoModel } from '@/common/models/perfil.model'
import { formatarNumeroRolo } from '@/common/utils/numero.util'
import { Ancoras } from '@/common/utils/rotas.util'

interface IProps {
  servicos: IItemTextoModel[]
  titulo: string
}

/**
 * Serviços como lista editorial, numerada como os créditos de um filme:
 * número, nome e uma linha de descrição, sem cartões nem ícones.
 */
export function SecaoServicos({ servicos, titulo }: Readonly<IProps>) {
  if (servicos.length === 0) return null

  return (
    <Secao id={Ancoras.SERVICOS} titulo={titulo}>
      <ol className="border-border border-b">
        {servicos.map((servico, indice) => (
          <li
            key={servico.titulo}
            className="group grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-2 border-border border-t py-6 md:grid-cols-12 md:items-baseline md:gap-6 md:py-7"
          >
            <span
              aria-hidden="true"
              className="numeros-tabulares pt-1 text-muted-foreground text-sm transition-colors group-hover:text-destaque md:col-span-1 md:pt-0"
            >
              {formatarNumeroRolo(indice + 1)}
            </span>
            <h3 className="titulo-secao text-xl transition-colors group-hover:text-destaque md:col-span-5 md:text-[1.625rem]">
              {servico.titulo}
            </h3>
            <p className="col-start-2 text-muted-foreground md:col-span-6 md:col-start-7">
              {servico.descricao}
            </p>
          </li>
        ))}
      </ol>
    </Secao>
  )
}
