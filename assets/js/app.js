// ══════════════════════════════════════════════
//  app.js — Dados e lógica compartilhados
//  index.html  +  detalhe.html
// ══════════════════════════════════════════════

const dados = {
  versoes: [
    {
      id: 1,
      nome: "Firefox 57 — Quantum",
      versao: "57.0",
      lancamento: "2017-11-14",
      descricao: "A maior atualização da história do Firefox. O motor Quantum trouxe velocidade absurda e uso muito menor de memória RAM.",
      conteudo: "O Firefox Quantum foi uma reescrita quase completa do motor do navegador. Com a engine Stylo (CSS em paralelo) e o motor de layout Gecko reescrito em Rust, o browser ficou 2x mais rápido que a versão anterior e consumia 30% menos memória que o Chrome. Foi o marco que colocou o Firefox de volta na disputa.",
      pais: "EUA",
      destaque: true,
      imagem_principal: "/assets/img/2019.png",
      cor: "#ff7139",
      extensoes: [
        {
          id: 1,
          nome: "uBlock Origin",
          descricao: "O bloqueador de anúncios mais eficiente. Leve, open-source e sem deixar rastros.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=ublockorigin.com"
        },
        {
          id: 2,
          nome: "Privacy Badger",
          descricao: "Aprende automaticamente quais rastreadores bloquear enquanto você navega.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=privacybadger.org"
        },
        {
          id: 3,
          nome: "Tree Style Tab",
          descricao: "Reorganiza as abas verticalmente em forma de árvore — perfeito para quem abre muitas abas.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=addons.mozilla.org"
        },
        {
          id: 4,
          nome: "Dark Reader",
          descricao: "Aplica modo escuro em qualquer site, com controle de brilho e contraste.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=darkreader.org"
        }
      ]
    },
    {
      id: 2,
      nome: "Firefox 70",
      versao: "70.0",
      lancamento: "2019-10-22",
      descricao: "Introduziu o Lockwise — gerenciador de senhas nativo — e o Firefox Social Container para isolar o Facebook.",
      conteudo: "A versão 70 apostou pesado em privacidade. O painel de proteção mostra em tempo real quantos rastreadores foram bloqueados. O Facebook Container virou extensão oficial, impedindo o Facebook de rastrear você fora do site. O Lockwise gerencia senhas com criptografia forte e sincronização via Firefox Sync.",
      pais: "EUA",
      destaque: true,
      imagem_principal: "/assets/img/2019.png",
      cor: "#9059ff",
      extensoes: [
        {
          id: 1,
          nome: "Facebook Container",
          descricao: "Isola sua atividade no Facebook para impedir rastreamento fora da rede social.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=facebook.com"
        },
        {
          id: 2,
          nome: "Firefox Lockwise",
          descricao: "Gerenciador de senhas nativo, sincronizado com criptografia ponta-a-ponta.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=mozilla.org"
        },
        {
          id: 3,
          nome: "Disconnect",
          descricao: "Bloqueia rastreadores invisíveis e acelera o carregamento das páginas.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=disconnect.me"
        },
        {
          id: 4,
          nome: "HTTPS Everywhere",
          descricao: "Força conexões seguras HTTPS em todos os sites que suportam o protocolo.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=eff.org"
        }
      ]
    },
    {
      id: 3,
      nome: "Firefox 89 — Proton",
      versao: "89.0",
      lancamento: "2021-06-01",
      descricao: "Redesign completo da interface — mais limpa, moderna e com abas flutuantes. O visual mais bonito da história do Firefox.",
      conteudo: "O Proton foi o maior redesign visual desde o Firefox 29. A barra de abas ficou flutuante, menus foram simplificados e o design ganhou cantos arredondados e mais espaço em branco. A Density adaptativa ajusta automaticamente o tamanho da interface conforme o tamanho da janela. Foi polêmico mas trouxe o Firefox para o design moderno.",
      pais: "EUA",
      destaque: true,
      imagem_principal: "/assets/img/2021.png",
      cor: "#00b3f4",
      extensoes: [
        {
          id: 1,
          nome: "Tabliss",
          descricao: "Nova guia personalizável com wallpapers, widgets de produtividade e clima.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=tabliss.io"
        },
        {
          id: 2,
          nome: "Firefox Multi-Account Containers",
          descricao: "Divide abas em 'caixinhas' coloridas — cada container tem cookies separados.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=addons.mozilla.org"
        },
        {
          id: 3,
          nome: "Vimium-FF",
          descricao: "Navegue em qualquer site só com o teclado, ao estilo do editor Vim.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=github.com"
        },
        {
          id: 4,
          nome: "OneTab",
          descricao: "Converte todas as abas abertas em uma lista, economizando até 95% de memória.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=one-tab.com"
        }
      ]
    },
    {
      id: 4,
      nome: "Firefox 100",
      versao: "100.0",
      lancamento: "2022-05-03",
      descricao: "A versão centenária trouxe legendas ao vivo em vídeos, HDR no macOS e melhorias de desempenho no Windows 11.",
      conteudo: "Firefox 100 foi uma versão especial de marco. Introduziu legendas ao vivo geradas por IA em vídeos no YouTube e Netflix, suporte completo a HDR no macOS Monterey, melhorias no Picture-in-Picture e desempenho muito melhorado no Windows 11 com suporte a DirectComposition. Também corrigiu um bug histórico de sites que checavam se o User-Agent tinha dois dígitos.",
      pais: "EUA",
      destaque: false,
      imagem_principal: "/assets/img/2021.png",
      cor: "#ff7139",
      extensoes: [
        {
          id: 1,
          nome: "YouTube Picture-in-Picture",
          descricao: "Assista YouTube em uma janelinha flutuante enquanto usa outras abas.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=youtube.com"
        },
        {
          id: 2,
          nome: "Enhancer for YouTube",
          descricao: "Adiciona controles de velocidade, loops, corta anúncios e melhora o player.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=youtube.com"
        },
        {
          id: 3,
          nome: "Return YouTube Dislike",
          descricao: "Restaura o contador de dislikes nos vídeos do YouTube.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=returnyoutubedislike.com"
        },
        {
          id: 4,
          nome: "SponsorBlock",
          descricao: "Pula automaticamente os segmentos patrocinados dentro de vídeos do YouTube.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=sponsor.ajay.app"
        }
      ]
    },
    {
      id: 5,
      nome: "Firefox 115 — ESR",
      versao: "115.0 ESR",
      lancamento: "2023-07-04",
      descricao: "Versão de suporte estendido para empresas e usuários que precisam de estabilidade máxima por mais tempo.",
      conteudo: "O Firefox ESR (Extended Support Release) é voltado para ambientes corporativos e usuários que preferem estabilidade a novidades. A versão 115 trouxe suporte melhorado a políticas de TI via arquivos JSON, integração com Active Directory e o novo importador de dados que suporta Chrome, Edge, IE e Opera de uma vez só. Recebe atualizações de segurança por 1 ano.",
      pais: "EUA",
      destaque: false,
      imagem_principal: "/assets/img/mozilla.png",
      cor: "#9059ff",
      extensoes: [
        {
          id: 1,
          nome: "NoScript",
          descricao: "Bloqueia JavaScript, Flash e outros scripts por padrão — máxima segurança.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=noscript.net"
        },
        {
          id: 2,
          nome: "ClearURLs",
          descricao: "Remove parâmetros de rastreamento das URLs antes de você acessar os sites.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=addons.mozilla.org"
        },
        {
          id: 3,
          nome: "Bitwarden",
          descricao: "Gerenciador de senhas open-source com autofill e cofre criptografado na nuvem.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=bitwarden.com"
        },
        {
          id: 4,
          nome: "Cookie AutoDelete",
          descricao: "Deleta automaticamente os cookies de abas fechadas para proteger sua privacidade.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=addons.mozilla.org"
        }
      ]
    },
    {
      id: 6,
      nome: "Firefox 121",
      versao: "121.0",
      lancamento: "2023-12-19",
      descricao: "Trouxe suporte ao codec AV1 acelerado por hardware e melhorias significativas no modo leitura.",
      conteudo: "Firefox 121 foi uma versão importante para quem assiste vídeos. Passou a usar aceleração de hardware para decodificar AV1, o codec de vídeo mais eficiente da atualidade — isso reduziu o consumo de CPU em até 40% em vídeos HD. O modo leitura ganhou opção de texto em voz alta com velocidade ajustável. Também melhorou muito o suporte a WebGL para jogos no navegador.",
      pais: "EUA",
      destaque: false,
      imagem_principal: "/assets/img/mozilla.png",
      cor: "#00b3f4",
      extensoes: [
        {
          id: 1,
          nome: "Video Speed Controller",
          descricao: "Controla a velocidade de qualquer vídeo na web com atalhos de teclado.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=addons.mozilla.org"
        },
        {
          id: 2,
          nome: "Read Aloud",
          descricao: "Lê qualquer texto da página em voz alta com vozes naturais em vários idiomas.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=readaloud.app"
        },
        {
          id: 3,
          nome: "Mercury Reader",
          descricao: "Remove distrações da página e apresenta só o conteúdo principal para leitura.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=mercury.postlight.com"
        },
        {
          id: 4,
          nome: "Gesturefy",
          descricao: "Navegue por gestos do mouse — configure ações para qualquer direção de arraste.",
          imagem: "https://www.google.com/s2/favicons?sz=128&domain=addons.mozilla.org"
        }
      ]
    }
  ]
};

// ── Funções utilitárias ──────────────────────

// Pega versoes em destaque
function getDestaques() {
  return dados.versoes.filter(v => v.destaque);
}

// Pega todas as versoes
function getTodas() {
  return dados.versoes;
}

// Pega versao por ID
function getVersaoPorId(id) {
  return dados.versoes.find(v => v.id === parseInt(id));
}

// Formata data ptBR
function formatarData(str) {
  const [ano, mes, dia] = str.split('-');
  const meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun',
                 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  return `${dia} ${meses[parseInt(mes) - 1]}. ${ano}`;
}