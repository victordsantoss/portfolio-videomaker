import 'server-only'

import { cache } from 'react'

import type { TIdioma } from '@/common/i18n/idioma.constant'
import type { IPerfilModel } from '@/common/models/perfil.model'
import conteudoPerfil from '@/content/perfil.json'
import { envServidor } from '@/infrastructure/env/server.env'

import { filtrarExemplos, validarConteudo } from '../../../_core/conteudo.util'
import { perfilConteudoSchema } from '../perfil.dto'
import { PerfilMapper } from '../perfil.mapper'

const lerPerfil = cache(() =>
  validarConteudo(perfilConteudoSchema, conteudoPerfil, 'src/content/perfil.json'),
)

export const perfilService = {
  async buscar(idioma: TIdioma): Promise<IPerfilModel> {
    const perfil = PerfilMapper.paraModel(lerPerfil(), idioma)
    return {
      ...perfil,
      depoimentos: filtrarExemplos(perfil.depoimentos, envServidor.EXIBIR_EXEMPLOS),
    }
  },
}
