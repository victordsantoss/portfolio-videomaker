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
