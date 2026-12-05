import { FormatoPublicacaoEnum } from '../../enums/projeto.enum'
import type { IDicionario } from '../dicionario.type'

export const DICIONARIO_PT: IDicionario = {
  metadados: {
    descricao:
      'Videomaker: vídeos institucionais, comerciais e para redes sociais, cobertura de eventos, palestras, depoimentos e imagens aéreas. Portfólio e contato para orçamentos.',
  },
  navegacao: {
    rotulo: 'Navegação principal',
    pularParaConteudo: 'Ir para o conteúdo',
    inicio: 'Página inicial',
    trabalhos: 'Trabalhos',
    sobre: 'Sobre',
    servicos: 'Serviços',
    contato: 'Contato',
    abrirMenu: 'Abrir menu',
    fecharMenu: 'Fechar menu',
    menu: 'Menu',
  },
  preferencias: {
    idioma: 'Idioma',
    temaClaro: 'Usar tema claro',
    temaEscuro: 'Usar tema escuro',
  },
  inicio: {
    verTrabalhos: 'Ver trabalhos',
    faleComigo: 'Fale comigo',
    trabalhos: 'Trabalhos',
    trabalhosDescricao: 'Publicações produzidas para clientes e marcas, organizadas por projeto.',
    verMaisTrabalhos: (quantidade) => `Ver mais trabalhos (${quantidade})`,
    verMenosTrabalhos: 'Ver menos',
    verProjeto: 'Ver trabalho',
    sobre: 'Sobre',
    servicos: 'Serviços',
    processo: 'Como funciona',
    processoDescricao:
      'Do primeiro contato à entrega, cada etapa tem prazo e responsável definidos.',
    clientes: 'Com quem já trabalhei',
    contatoTitulo: 'Vamos conversar sobre o seu projeto.',
    contatoDescricao:
      'Peça um orçamento ou tire dúvidas pelo WhatsApp, por telefone ou pelo Instagram.',
  },
  hero: {
    pedirOrcamento: 'Pedir orçamento',
    trabalhoPara: 'Trabalho para',
    clientes: 'Clientes',
    verTrabalho: 'Ver trabalho',
    pausar: 'Pausar vídeo',
    reproduzir: 'Reproduzir vídeo',
  },
  contato: {
    email: 'E-mail',
    whatsapp: 'WhatsApp',
    telefone: 'Telefone',
    instagram: 'Instagram',
    abreEmNovaAba: '(abre em nova aba)',
    mensagemWhatsapp: 'Olá, Matheus! Gostaria de conversar sobre um projeto de vídeo.',
  },
  projeto: {
    todosOsTrabalhos: 'Todos os trabalhos',
    data: 'Data',
    publicacoes: 'Publicações',
    formatos: 'Formatos',
    abrirNoInstagram: 'Abrir no Instagram',
    perfil: 'Perfil',
    contarPublicacoes: (quantidade) =>
      quantidade === 1 ? '1 publicação' : `${quantidade} publicações`,
    contarFormato: (formato, quantidade) =>
      `${quantidade} ${{ [FormatoPublicacaoEnum.REEL]: 'reel', [FormatoPublicacaoEnum.POST]: 'post', [FormatoPublicacaoEnum.VIDEO]: 'vídeo' }[formato]}${quantidade === 1 ? '' : 's'}`,
    semImagem: 'Imagem em breve',
    assistir: 'Assistir',
    assistirTitulo: 'Assistir ao vídeo',
    registros: 'Frames',
    creditos: 'Créditos',
    outrosProjetos: 'Outros trabalhos',
    anterior: 'Trabalho anterior',
    proximo: 'Próximo trabalho',
  },
  formatosPublicacao: {
    [FormatoPublicacaoEnum.REEL]: 'Reel',
    [FormatoPublicacaoEnum.POST]: 'Post',
    [FormatoPublicacaoEnum.VIDEO]: 'Vídeo',
  },
  preview: {
    abrir: 'Ver prévia',
    fechar: 'Fechar prévia',
    indisponivel: 'A prévia desta publicação não está disponível.',
    tituloIncorporacao: 'Publicação do Instagram',
  },
  estados: {
    carregando: 'Carregando',
    naoEncontradoTitulo: 'Esta página saiu de cena.',
    naoEncontradoDescricao:
      'O endereço pode ter mudado ou nunca ter existido. Os trabalhos continuam na página inicial.',
    erroTitulo: 'Não foi possível carregar esta página.',
    erroDescricao: 'Tente de novo. Se o problema continuar, volte para a página inicial.',
    tentarNovamente: 'Tentar novamente',
    voltarAoInicio: 'Voltar ao início',
  },
  rodape: {
    direitos: 'Todos os direitos reservados.',
    voltarAoTopo: 'Voltar ao topo',
  },
}
