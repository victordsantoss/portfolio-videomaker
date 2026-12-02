/** Link de e-mail com assunto opcional. */
export function criarLinkEmail(email: string, assunto?: string): string {
  return assunto ? `mailto:${email}?subject=${encodeURIComponent(assunto)}` : `mailto:${email}`
}

/** Link do WhatsApp. Aceita o número em qualquer formato e mantém só os dígitos. */
export function criarLinkWhatsapp(numero: string, mensagem?: string): string {
  const digitos = numero.replace(/\D/g, '')
  const texto = mensagem ? `?text=${encodeURIComponent(mensagem)}` : ''
  return `https://wa.me/${digitos}${texto}`
}

/** Link do perfil no Instagram, com ou sem @. */
export function criarLinkInstagram(usuario: string): string {
  return `https://www.instagram.com/${usuario.replace(/^@/, '')}/`
}

/** Link de ligação telefônica, sempre em formato internacional (+DDI). */
export function criarLinkTelefone(numero: string): string {
  return `tel:+${numero.replace(/\D/g, '')}`
}

/**
 * Formata um número brasileiro (com ou sem DDI 55) para exibição, no padrão nacional.
 * @example formatarTelefone('5561993774395') // '(61) 99377-4395'
 */
export function formatarTelefone(numero: string): string {
  const digitos = numero.replace(/\D/g, '')
  const partes = /^(?:55)?(\d{2})(\d{4,5})(\d{4})$/.exec(digitos)
  if (!partes) return numero
  const [, ddd, inicio, fim] = partes
  return `(${ddd}) ${inicio}-${fim}`
}
