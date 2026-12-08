import type { TIdioma } from '@/common/i18n/idioma.constant'
import type { IItemTextoModel, IPerfilModel } from '@/common/models/perfil.model'

import { localizar, localizarTexto, type TImagemConteudo } from '../../_core/conteudo.util'
import type { TPerfilConteudoDto } from './perfil.dto'

export const PerfilMapper = {
  paraModel(dto: TPerfilConteudoDto, idioma: TIdioma): IPerfilModel {
    const imagem = (valor: TImagemConteudo) => ({
      url: valor.url,
      alt: localizar(valor.alt, idioma),
    })
    const item = (valor: TPerfilConteudoDto['servicos'][number]): IItemTextoModel => ({
      titulo: localizar(valor.titulo, idioma),
      descricao: localizar(valor.descricao, idioma),
    })

    return {
      nome: dto.nome,
      especialidade: localizar(dto.especialidade, idioma),
      hero: {
        linhasTitulo: localizar(dto.hero.linhasTitulo, idioma),
        subtitulo: localizar(dto.hero.subtitulo, idioma),
        local: dto.hero.local ? localizar(dto.hero.local, idioma) : undefined,
        destaques: dto.hero.destaques,
      },
      sobre: {
        foto: dto.sobre.foto ? imagem(dto.sobre.foto) : undefined,
        paragrafos: dto.sobre.paragrafos.map((paragrafo) => localizar(paragrafo, idioma)),
        fatos: dto.sobre.fatos.map((fato) => ({
          rotulo: localizar(fato.rotulo, idioma),
          valor: localizar(fato.valor, idioma),
        })),
      },
      servicos: dto.servicos.map(item),
      processo: dto.processo.map(item),
      clientes: dto.clientes.map((cliente) => ({
        nome: cliente.nome,
        logo: cliente.logo ? imagem(cliente.logo) : undefined,
      })),
      depoimentos: dto.depoimentos.map((depoimento) => ({
        texto: localizar(depoimento.texto, idioma),
        autor: depoimento.autor,
        funcao: depoimento.funcao ? localizar(depoimento.funcao, idioma) : undefined,
        projeto: depoimento.projeto ? localizarTexto(depoimento.projeto, idioma) : undefined,
        slugProjeto: depoimento.slugProjeto,
        foto: depoimento.foto ? imagem(depoimento.foto) : undefined,
        nota: depoimento.nota,
        ehExemplo: depoimento.ehExemplo,
      })),
      contatos: dto.contatos,
    }
  },
}
