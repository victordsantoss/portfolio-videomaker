import { Quadro } from '@/common/components/quadro/quadro.component'
import type { IPerfilModel } from '@/common/models/perfil.model'
import { cn } from '@/common/utils/classes.util'
import { Ancoras } from '@/common/utils/rotas.util'

interface IProps {
  nome: string
  especialidade: string
  sobre: IPerfilModel['sobre']
  titulo: string
}

/**
 * Apresentação editorial: o primeiro parágrafo como abertura em corpo grande, os demais em texto
 * corrido. A foto é opcional; sem ela, a composição fica só tipográfica.
 */
export function SecaoSobre({ nome, especialidade, sobre, titulo }: Readonly<IProps>) {
  const [abertura, ...demais] = sobre.paragrafos

  return (
    <section
      id={Ancoras.SOBRE}
      aria-labelledby="sobre-titulo"
      className="moldura grid gap-12 pt-4 pb-12 md:grid-cols-12 md:gap-6 md:pt-8 md:pb-18"
    >
      {sobre.foto ? (
        <Quadro
          imagem={sobre.foto}
          sizes="(min-width: 48rem) 36vw, 100vw"
          // Foto recortada do tronco para cima (752×940), na mesma proporção 4:5 do quadro.
          className="aspect-[4/5] md:col-span-5 lg:col-span-4"
        />
      ) : (
        // Sem foto, a seção vem logo após o hero, que já mostra o nome: aqui basta o título da seção.
        <header className="flex flex-col md:col-span-5 lg:col-span-4">
          <h2 id="sobre-titulo" className="titulo-secao text-[1.75rem] md:text-[2.25rem]">
            {titulo}
          </h2>
          <p className="mt-2 text-muted-foreground">{especialidade}</p>
        </header>
      )}

      <div
        className={cn(
          'flex flex-col md:col-span-6 md:col-start-7',
          sobre.foto && 'lg:col-span-6 lg:col-start-6 lg:pl-10',
        )}
      >
        {sobre.foto ? (
          <>
            <h2 id="sobre-titulo" className="titulo-secao text-[1.75rem] md:text-[2.25rem]">
              {titulo}
            </h2>
            <p className="mt-2 mb-10 text-muted-foreground">
              {nome} · {especialidade}
            </p>
          </>
        ) : null}
        {abertura ? (
          <p className="titulo-secao max-w-2xl text-[clamp(1.5rem,2.6vw,2.25rem)] text-foreground">
            {abertura}
          </p>
        ) : null}
        {demais.length > 0 ? (
          <div className="mt-8 flex max-w-xl flex-col gap-5 text-[1.125rem] text-texto-apoio leading-relaxed md:mt-10">
            {demais.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>
        ) : null}
        {sobre.fatos.length > 0 ? (
          <dl className="mt-auto grid gap-6 border-border border-t pt-6 sm:grid-cols-3 md:mt-16">
            {sobre.fatos.map((fato) => (
              <div key={fato.rotulo}>
                <dt className="text-muted-foreground text-sm">{fato.rotulo}</dt>
                <dd className="mt-1">{fato.valor}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  )
}
