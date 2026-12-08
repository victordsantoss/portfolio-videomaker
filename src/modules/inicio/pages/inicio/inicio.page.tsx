import type { Metadata } from 'next'

import { perfilService } from '@/api/resources/perfil/server/perfil.service'
import { projetoService } from '@/api/resources/projeto/server/projeto.service'
import type { IDicionario } from '@/common/i18n/dicionario.type'
import { obterDicionario } from '@/common/i18n/dicionario.util'
import type { TIdioma } from '@/common/i18n/idioma.constant'
import type { IContatosModel } from '@/common/models/perfil.model'
import {
  criarLinkEmail,
  criarLinkInstagram,
  criarLinkTelefone,
  criarLinkWhatsapp,
  formatarTelefone,
} from '@/common/utils/contato.util'
import { formatarMesAno } from '@/common/utils/data.util'
import { Ancoras } from '@/common/utils/rotas.util'
import { ProjetoPaginas } from '@/modules/projeto'

import { montarDepoimentos } from '../../utils/depoimentos.util'
import { type IDestaqueHero, montarDestaquesHero } from '../../utils/destaques-hero.util'
import { gerarMetadadosInicio } from '../../utils/inicio-metadados.util'
import type { IDestaqueHeroItem } from './components/hero/hero.type'
import { SecaoHero } from './components/hero/secao-hero.component'
import { SecaoClientes } from './components/secao-clientes.component'
import { type ICanalContato, SecaoContato } from './components/secao-contato.component'
import { SecaoDepoimentos } from './components/secao-depoimentos.component'
import { SecaoProcesso } from './components/secao-processo.component'
import { SecaoServicos } from './components/secao-servicos.component'
import { SecaoSobre } from './components/secao-sobre.component'
import { TrabalhosSelecionados } from './components/trabalhos-selecionados.component'

interface IProps {
  idioma: TIdioma
}

export async function InicioPage({ idioma }: Readonly<IProps>) {
  const [perfil, projetos] = await Promise.all([
    perfilService.buscar(idioma),
    projetoService.listar(idioma),
  ])
  const textos = obterDicionario(idioma)
  const destaques = montarDestaquesItens(
    montarDestaquesHero(perfil.hero.destaques, projetos),
    idioma,
    textos,
  )
  const { whatsapp } = perfil.contatos

  return (
    <>
      <SecaoHero
        nome={perfil.nome}
        especialidade={perfil.especialidade}
        hero={perfil.hero}
        destaques={destaques}
        clientes={projetos.map((projeto) => ({
          titulo: projeto.titulo,
          href: ProjetoPaginas.detalhe(idioma, projeto.slug),
        }))}
        acoes={{
          orcamento: whatsapp
            ? {
                href: criarLinkWhatsapp(whatsapp, textos.contato.mensagemWhatsapp),
                ehExterno: true,
              }
            : { href: `#${Ancoras.CONTATO}`, ehExterno: false },
          hrefTrabalhos: `#${Ancoras.TRABALHOS}`,
        }}
        textos={{
          ...textos.hero,
          verTrabalhos: textos.inicio.verTrabalhos,
          abreEmNovaAba: textos.contato.abreEmNovaAba,
        }}
      />
      <TrabalhosSelecionados idioma={idioma} projetos={projetos} textos={textos} />
      <SecaoSobre
        nome={perfil.nome}
        especialidade={perfil.especialidade}
        sobre={perfil.sobre}
        titulo={textos.inicio.sobre}
      />
      <SecaoServicos servicos={perfil.servicos} titulo={textos.inicio.servicos} />
      <SecaoDepoimentos
        titulo={textos.inicio.depoimentos}
        depoimentos={montarDepoimentos(perfil.depoimentos, projetos, (slug) =>
          ProjetoPaginas.detalhe(idioma, slug),
        )}
        textos={{ nota: textos.inicio.notaDepoimento }}
      />
      <SecaoProcesso
        etapas={perfil.processo}
        titulo={textos.inicio.processo}
        descricao={textos.inicio.processoDescricao}
      />
      <SecaoClientes titulo={textos.inicio.clientes} clientes={perfil.clientes} />
      <SecaoContato
        titulo={textos.inicio.contatoTitulo}
        descricao={textos.inicio.contatoDescricao}
        canais={montarCanais(perfil.contatos, textos.contato)}
        textoNovaAba={textos.contato.abreEmNovaAba}
      />
    </>
  )
}

export async function gerarMetadadosInicioPage({ idioma }: IProps): Promise<Metadata> {
  const [perfil, projetos] = await Promise.all([
    perfilService.buscar(idioma),
    projetoService.listar(idioma),
  ])
  const [primeiroDestaque] = montarDestaquesHero(perfil.hero.destaques, projetos)
  return gerarMetadadosInicio({
    idioma,
    nome: perfil.nome,
    especialidade: perfil.especialidade,
    descricao: obterDicionario(idioma).metadados.descricao,
    imagem: primeiroDestaque?.publicacao.thumbnail,
  })
}

/** Destaques do hero com link, formato e data já no idioma da página. O perfil exige ao menos um. */
function montarDestaquesItens(
  destaques: IDestaqueHero[],
  idioma: TIdioma,
  textos: IDicionario,
): IDestaqueHeroItem[] {
  if (destaques.length === 0) {
    throw new Error('src/content/perfil.json → hero.destaques precisa de ao menos um item.')
  }
  return destaques.map((destaque) => ({
    titulo: destaque.titulo,
    href: ProjetoPaginas.detalhe(idioma, destaque.slug),
    formato: textos.formatosPublicacao[destaque.publicacao.formato],
    data: destaque.data ? formatarMesAno(destaque.data, idioma) : undefined,
    publicacao: destaque.publicacao,
  }))
}

/** Canais na ordem de preferência; só aparecem os que estiverem cadastrados. */
function montarCanais(contatos: IContatosModel, textos: IDicionario['contato']): ICanalContato[] {
  const canais: ICanalContato[] = []
  if (contatos.whatsapp) {
    canais.push(
      {
        rotulo: textos.whatsapp,
        valor: formatarTelefone(contatos.whatsapp),
        href: criarLinkWhatsapp(contatos.whatsapp, textos.mensagemWhatsapp),
        ehExterno: true,
      },
      {
        rotulo: textos.telefone,
        valor: formatarTelefone(contatos.whatsapp),
        href: criarLinkTelefone(contatos.whatsapp),
        ehExterno: false,
      },
    )
  }
  if (contatos.instagram) {
    canais.push({
      rotulo: textos.instagram,
      valor: `@${contatos.instagram.replace(/^@/, '')}`,
      href: criarLinkInstagram(contatos.instagram),
      ehExterno: true,
    })
  }
  if (contatos.email) {
    canais.push({
      rotulo: textos.email,
      valor: contatos.email,
      href: criarLinkEmail(contatos.email),
      ehExterno: false,
    })
  }
  return canais
}
