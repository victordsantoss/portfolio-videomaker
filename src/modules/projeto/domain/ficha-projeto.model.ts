/** Uma linha da ficha técnica do trabalho (ex.: "Formatos" → "4 reels, 5 posts"). */
export interface IItemFichaModel {
  rotulo: string
  valor: string
  /** Link externo do valor (ex.: perfil no Instagram). */
  href?: string
  textoNovaAba?: string
}
