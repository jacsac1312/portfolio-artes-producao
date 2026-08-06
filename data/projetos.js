// Fonte única do conteúdo dos projetos — os componentes da cena (Fase 5)
// só percorrem esse array, nunca têm texto ou caminho de imagem "chumbado"
// no JSX. As imagens hoje são placeholders .svg gerados localmente (não há
// como baixar as fotos reais do Wix automaticamente). Pra trocar por uma
// foto de verdade: coloque o arquivo novo em public/imagens/projetos/<slug>/
// e ajuste o `src` aqui embaixo pra apontar pro nome/extensão do arquivo novo.
//
// `categoria` espelha as seções do site original (Branding / Editorial /
// Outros) e é o que agrupa os painéis na cena 3D.

export const projetos = [
  {
    slug: "polygoland",
    categoria: "branding",
    titulo: "PolygoLand",
    tagline: "papercraft 3D em modo quebra-cabeça // patch notes: Pepakura",
    descricao:
      "A PolygoLand transforma folhas de papel em quebra-cabeças 3D inspirados na arte japonesa Pepakura — peças que se encaixam como um save file físico da imaginação. Cuidei da identidade visual completa: logo, peças de produto, vídeo institucional e conteúdo para redes sociais.",
    tags: ["branding", "identidade-visual", "logo", "video", "social-media"],
    imagens: [
      { src: "/imagens/projetos/polygoland/01-capa.svg", alt: "Identidade visual da PolygoLand" },
      { src: "/imagens/projetos/polygoland/02-identidade-visual.svg", alt: "Aplicações da marca PolygoLand" },
      { src: "/imagens/projetos/polygoland/03-video-institucional.svg", alt: "Still do vídeo institucional da PolygoLand" },
    ],
    arquivos: [
      { titulo: "Manual de montagem 01", href: "/imagens/projetos/polygoland/manuais/manual-montagem-01.pdf" },
      { titulo: "Manual de montagem 02", href: "/imagens/projetos/polygoland/manuais/manual-montagem-02.pdf" },
    ],
  },
  {
    slug: "turismo-em-numeros",
    categoria: "editorial",
    titulo: "Turismo em Números",
    tagline: "diagramação editorial // edição #83",
    descricao:
      "Diagramação da revista online Turismo em Números, edição 83 — capa e matéria de mercado, organizadas como quem estrutura uma grade de dados: hierarquia clara, respiro certo, informação fácil de escanear.",
    tags: ["editorial", "diagramação", "revista"],
    imagens: [
      { src: "/imagens/projetos/turismo-em-numeros/01-capa.svg", alt: "Capa da edição 83 da revista Turismo em Números" },
      { src: "/imagens/projetos/turismo-em-numeros/02-mercado.svg", alt: "Matéria de mercado da revista Turismo em Números" },
      { src: "/imagens/projetos/turismo-em-numeros/03-galeria.svg", alt: "Página interna da revista Turismo em Números" },
      { src: "/imagens/projetos/turismo-em-numeros/04-galeria.svg", alt: "Página interna da revista Turismo em Números" },
      { src: "/imagens/projetos/turismo-em-numeros/05-galeria.svg", alt: "Página interna da revista Turismo em Números" },
    ],
  },
  {
    slug: "livros-ulbra-ead",
    categoria: "editorial",
    titulo: "Livros SOCIESC — EaD",
    tagline: "diagramação editorial // dois livros, uma capa dupla-face",
    descricao:
      "Projeto gráfico de dois livros didáticos para o ensino a distância da SOCIESC — \"Estética e História da Arte\" e \"Arte e Aprendizagem\" — com capa dupla-face, sistema de divisão de capítulos e diagramação interna pensada para leitura longa sem cansar.",
    tags: ["editorial", "diagramação", "livro-didático"],
    imagens: [
      { src: "/imagens/projetos/livros-ulbra-ead/01-capa-dupla.svg", alt: "Capa dupla-face dos livros SOCIESC EaD" },
      { src: "/imagens/projetos/livros-ulbra-ead/02-divisao-capitulos.svg", alt: "Divisão de capítulos dos livros SOCIESC EaD" },
      { src: "/imagens/projetos/livros-ulbra-ead/03-paginas-internas.svg", alt: "Páginas internas dos livros SOCIESC EaD" },
    ],
  },
  {
    slug: "nanquim",
    categoria: "outros",
    titulo: "Nanquim",
    tagline: "ilustração // traço puro, sem undo",
    descricao:
      "Série de ilustrações a nanquim — traço direto, sem camada de correção: o que sai da pena é o resultado final.",
    tags: ["ilustração", "nanquim", "traço"],
    imagens: [
      { src: "/imagens/projetos/nanquim/ilu5.svg", alt: "Ilustração a nanquim 5" },
      { src: "/imagens/projetos/nanquim/ilu6.svg", alt: "Ilustração a nanquim 6" },
      { src: "/imagens/projetos/nanquim/ilu8.svg", alt: "Ilustração a nanquim 8" },
    ],
  },
  {
    slug: "giz-pastel",
    categoria: "outros",
    titulo: "Giz Pastel",
    tagline: "ilustração // textura analógica",
    descricao:
      "Estudo em giz pastel, explorando textura e cor em técnica totalmente analógica — o oposto do mundo vetorial do dia a dia.",
    tags: ["ilustração", "giz-pastel"],
    imagens: [
      { src: "/imagens/projetos/giz-pastel/01-obra.svg", alt: "Obra em giz pastel" },
    ],
  },
  {
    slug: "xilogravura",
    categoria: "outros",
    titulo: "Xilogravura",
    tagline: "ilustração // gravura em matriz de madeira",
    descricao:
      "Gravura em matriz de madeira — cada cópia carrega as marcas do processo manual, sem dois resultados exatamente iguais.",
    tags: ["ilustração", "xilogravura", "gravura"],
    imagens: [
      { src: "/imagens/projetos/xilogravura/01-obra.svg", alt: "Obra em xilogravura" },
    ],
  },
];
