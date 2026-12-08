import type { IItemFichaModel } from '../../../domain/ficha-projeto.model'
import { FichaProjeto } from './ficha-projeto.component'

interface IProps {
  resumo?: string
  ficha: IItemFichaModel[]
  ondeAssistir: { titulo: string; texto: string }
}

/** Coluna que acompanha o scroll ao lado dos frames: resumo, ficha e onde as publicações tocam. */
export function ContextoProjeto({ resumo, ficha, ondeAssistir }: Readonly<IProps>) {
  return (
    <div className="flex flex-col gap-10 md:sticky md:top-24 md:col-span-4 md:self-start">
      {resumo ? (
        <p className="titulo-secao text-[1.375rem] text-texto-apoio md:text-[1.5rem]">{resumo}</p>
      ) : null}
      <FichaProjeto itens={ficha} />
      <div>
        <h2 className="text-muted-foreground text-sm">{ondeAssistir.titulo}</h2>
        <p className="mt-2 max-w-sm text-[0.95rem] text-texto-apoio">{ondeAssistir.texto}</p>
      </div>
    </div>
  )
}
