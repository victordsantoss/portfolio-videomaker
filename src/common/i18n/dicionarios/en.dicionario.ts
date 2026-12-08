import { FormatoPublicacaoEnum, OrigemPublicacaoEnum } from '../../enums/projeto.enum'
import type { IDicionario } from '../dicionario.type'

export const DICIONARIO_EN: IDicionario = {
  metadados: {
    descricao:
      'Videomaker: corporate, commercial and social media videos, coverage of events and talks, testimonials and aerial footage. Portfolio and contact for quotes.',
  },
  navegacao: {
    rotulo: 'Main navigation',
    pularParaConteudo: 'Skip to content',
    inicio: 'Home',
    trabalhos: 'Work',
    sobre: 'About',
    servicos: 'Services',
    contato: 'Contact',
    abrirMenu: 'Open menu',
    fecharMenu: 'Close menu',
    menu: 'Menu',
  },
  preferencias: {
    idioma: 'Language',
    temaClaro: 'Use light theme',
    temaEscuro: 'Use dark theme',
  },
  inicio: {
    verTrabalhos: 'See the work',
    faleComigo: 'Get in touch',
    trabalhos: 'Work',
    verMaisTrabalhos: (quantidade) => `See more work (${quantidade})`,
    verMenosTrabalhos: 'See less',
    verProjeto: 'View work',
    sobre: 'About',
    servicos: 'Services',
    processo: 'How it works',
    processoDescricao:
      'From the first message to delivery, every stage has a clear deadline and owner.',
    clientes: 'Clients',
    depoimentos: 'What clients say',
    notaDepoimento: (nota) => `Rated ${nota} out of 5`,
    contatoTitulo: "Let's talk about your project.",
    contatoDescricao: 'Ask for a quote or any questions on WhatsApp, by phone or on Instagram.',
  },
  hero: {
    pedirOrcamento: 'Get a quote',
    trabalhoPara: 'Work for',
    clientes: 'Clients',
    verTrabalho: 'View work',
    pausar: 'Pause video',
    reproduzir: 'Play video',
  },
  contato: {
    email: 'Email',
    whatsapp: 'WhatsApp',
    telefone: 'Phone',
    instagram: 'Instagram',
    abreEmNovaAba: '(opens in a new tab)',
    mensagemWhatsapp: "Hi, Matheus! I'd like to talk about a video project.",
  },
  projeto: {
    todosOsTrabalhos: 'All work',
    data: 'Date',
    publicacoes: 'Posts',
    formatos: 'Formats',
    abrirNoInstagram: 'Open on Instagram',
    perfil: 'Profile',
    contarPublicacoes: (quantidade) => (quantidade === 1 ? '1 post' : `${quantidade} posts`),
    contarFormato: (formato, quantidade) =>
      `${quantidade} ${{ [FormatoPublicacaoEnum.REEL]: 'reel', [FormatoPublicacaoEnum.POST]: 'post', [FormatoPublicacaoEnum.VIDEO]: 'video' }[formato]}${quantidade === 1 ? '' : 's'}`,
    semImagem: 'Image coming soon',
    assistir: 'Play',
    assistirTitulo: 'Watch the video',
    registros: 'Frames',
    creditos: 'Credits',
    outrosProjetos: 'More work',
    anterior: 'Previous work',
    proximo: 'Next work',
    posicao: (atual, total) => `Work ${atual} of ${total}`,
    maisPublicacoes: (quantidade) => `+${quantidade}`,
    verTodasPublicacoes: (titulo, total) => `${titulo}: see all ${total} posts`,
    ondeAssistir: 'Where to watch',
    ondeAssistirTexto: {
      [OrigemPublicacaoEnum.INSTAGRAM]:
        'Each frame opens a preview here. The original video lives on Instagram, one tap away.',
      [OrigemPublicacaoEnum.SITE]: 'The videos play right here, with sound and controls.',
      [OrigemPublicacaoEnum.MISTA]:
        'Some videos play right here; the others open a preview linking to Instagram.',
    },
    origemFrame: {
      [OrigemPublicacaoEnum.INSTAGRAM]: 'Instagram',
      [OrigemPublicacaoEnum.SITE]: 'On site',
    },
  },
  formatosPublicacao: {
    [FormatoPublicacaoEnum.REEL]: 'Reel',
    [FormatoPublicacaoEnum.POST]: 'Post',
    [FormatoPublicacaoEnum.VIDEO]: 'Video',
  },
  preview: {
    abrir: 'Preview',
    fechar: 'Close preview',
    indisponivel: 'A preview of this post is not available.',
    tituloIncorporacao: 'Instagram post',
  },
  estados: {
    carregando: 'Loading',
    naoEncontradoTitulo: 'This page has left the frame.',
    naoEncontradoDescricao:
      'The address may have changed or never existed. The work is still on the home page.',
    erroTitulo: "This page couldn't be loaded.",
    erroDescricao: 'Try again. If it keeps happening, go back to the home page.',
    tentarNovamente: 'Try again',
    voltarAoInicio: 'Back to home',
  },
  rodape: {
    direitos: 'All rights reserved.',
    voltarAoTopo: 'Back to top',
  },
}
