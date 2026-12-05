import type { FormatoPublicacaoEnum } from '../enums/projeto.enum'

/** Textos de interface de um idioma. Conteúdo editorial (projetos, bio) fica em src/content. */
export interface IDicionario {
  metadados: {
    descricao: string
  }
  navegacao: {
    rotulo: string
    pularParaConteudo: string
    inicio: string
    trabalhos: string
    sobre: string
    servicos: string
    contato: string
    abrirMenu: string
    fecharMenu: string
    menu: string
  }
  preferencias: {
    idioma: string
    temaClaro: string
    temaEscuro: string
  }
  inicio: {
    verTrabalhos: string
    faleComigo: string
    trabalhos: string
    trabalhosDescricao: string
    /** Ex.: "Ver mais trabalhos (4)". */
    verMaisTrabalhos: (quantidade: number) => string
    verMenosTrabalhos: string
    verProjeto: string
    sobre: string
    servicos: string
    processo: string
    processoDescricao: string
    clientes: string
    contatoTitulo: string
    contatoDescricao: string
  }
  hero: {
    pedirOrcamento: string
    /** Prefixo da legenda da imagem do hero (ex.: "Trabalho para" Isadora França). */
    trabalhoPara: string
    /** Rótulo da lista de clientes no hero. */
    clientes: string
    verTrabalho: string
    pausar: string
    reproduzir: string
  }
  contato: {
    email: string
    whatsapp: string
    telefone: string
    instagram: string
    abreEmNovaAba: string
    /** Primeira mensagem já escrita ao abrir o WhatsApp. */
    mensagemWhatsapp: string
  }
  projeto: {
    todosOsTrabalhos: string
    data: string
    publicacoes: string
    formatos: string
    abrirNoInstagram: string
    /** Rótulo da ficha com o perfil do cliente no Instagram. */
    perfil: string
    /** Ex.: "4 publicações". */
    contarPublicacoes: (quantidade: number) => string
    /** Ex.: "1 reel", "3 posts". */
    contarFormato: (formato: FormatoPublicacaoEnum, quantidade: number) => string
    semImagem: string
    assistir: string
    assistirTitulo: string
    registros: string
    creditos: string
    outrosProjetos: string
    anterior: string
    proximo: string
  }
  formatosPublicacao: Record<FormatoPublicacaoEnum, string>
  /** Preview de uma publicação em modal (vídeo local ou embed do Instagram). */
  preview: {
    /** Nome acessível do frame que abre o preview (ex.: "Ver prévia"). */
    abrir: string
    fechar: string
    /** Aviso quando não há vídeo local nem embed possível. */
    indisponivel: string
    /** Nome do iframe do Instagram. */
    tituloIncorporacao: string
  }
  estados: {
    carregando: string
    naoEncontradoTitulo: string
    naoEncontradoDescricao: string
    erroTitulo: string
    erroDescricao: string
    tentarNovamente: string
    voltarAoInicio: string
  }
  rodape: {
    direitos: string
    voltarAoTopo: string
  }
}
