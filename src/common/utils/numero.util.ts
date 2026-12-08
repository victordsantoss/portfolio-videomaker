/** Número com dois dígitos, como a numeração de um rolo de filme (ex.: 1 → "01", 11 → "11"). */
export function formatarNumeroRolo(valor: number): string {
  return String(valor).padStart(2, '0')
}
