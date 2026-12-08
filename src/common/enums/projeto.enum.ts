/**
 * Formato de uma publicação: identificado pelo endereço do post (/reel/ ou /p/) ou, sem post,
 * um vídeo local (ex.: perfil privado, com o arquivo enviado pelo cliente).
 */
export enum FormatoPublicacaoEnum {
  REEL = 'REEL',
  POST = 'POST',
  VIDEO = 'VIDEO',
}

/** Plataformas de vídeo que o reprodutor sabe incorporar. */
export enum PlataformaVideoEnum {
  YOUTUBE = 'youtube',
  VIMEO = 'vimeo',
}

/**
 * Onde as publicações de um trabalho são reproduzidas: no Instagram (prévia em modal com link
 * para o original), aqui no site (MP4 local) ou nos dois.
 */
export enum OrigemPublicacaoEnum {
  INSTAGRAM = 'INSTAGRAM',
  SITE = 'SITE',
  MISTA = 'MISTA',
}
