interface IItemFicha {
  rotulo: string
  valor: string
  /** Link externo do valor (ex.: perfil no Instagram). */
  href?: string
  textoNovaAba?: string
}

interface IProps {
  itens: IItemFicha[]
}

/** Ficha técnica curta logo abaixo do título, como os créditos de abertura de um filme. */
export function FichaProjeto({ itens }: Readonly<IProps>) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-border border-t pt-6 md:grid-cols-4">
      {itens.map((item) => (
        <div key={item.rotulo}>
          <dt className="text-muted-foreground text-sm">{item.rotulo}</dt>
          <dd className="numeros-tabulares mt-1">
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
