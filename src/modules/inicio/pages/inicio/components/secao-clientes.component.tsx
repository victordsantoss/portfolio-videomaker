import Image from 'next/image'

import { Secao } from '@/common/components/pagina/secao.component'
import type { IClienteModel } from '@/common/models/perfil.model'

interface IProps {
  titulo: string
  clientes: IClienteModel[]
}

/** Logos ou nomes de clientes. Só aparece quando houver clientes reais em src/content/perfil.json. */
export function SecaoClientes({ titulo, clientes }: Readonly<IProps>) {
  if (clientes.length === 0) return null

  return (
    <Secao id="clientes" titulo={titulo}>
      <ul className="flex flex-wrap items-center gap-x-12 gap-y-8 text-muted-foreground">
        {clientes.map((cliente) => (
          <li key={cliente.nome}>
            {cliente.logo ? (
              <Image
                src={cliente.logo.url}
                alt={cliente.logo.alt}
                width={140}
                height={48}
                className="h-8 w-auto object-contain opacity-70 grayscale"
              />
            ) : (
              <span className="titulo-secao text-lg">{cliente.nome}</span>
            )}
          </li>
        ))}
      </ul>
    </Secao>
  )
}
