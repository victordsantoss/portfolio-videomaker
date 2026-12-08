import type { IItemFichaModel } from '../../../domain/ficha-projeto.model'

interface IProps {
  itens: IItemFichaModel[]
}

/** Ficha técnica do trabalho, um item por linha, como numa claquete. */
export function FichaProjeto({ itens }: Readonly<IProps>) {
  return (
    <dl className="border-border border-b">
      {itens.map((item) => (
        <div
          key={item.rotulo}
          className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-border border-t py-3"
        >
          <dt className="text-muted-foreground text-sm">{item.rotulo}</dt>
          <dd className="numeros-tabulares">
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all underline-offset-4 transition-colors hover:text-destaque hover:underline"
              >
                {item.valor}
                {item.textoNovaAba ? <span className="sr-only"> {item.textoNovaAba}</span> : null}
              </a>
            ) : (
              item.valor
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
