/* Cadastro central da LUVIT: edite aqui sabores, embalagens, fotos, preços e capacidades.
   preco em reais por unidade (ex.: 5 = R$ 5,00). preco: null => mostra "Valor a confirmar pelo WhatsApp"
   trufasExatas (embalagens): a embalagem só pode ser escolhida com exatamente essa quantidade de trufas.
   preco (embalagens): valor fixo somado ao pedido. acrescimoPorTrufa (embalagens): valor somado a cada trufa quando a embalagem é escolhida.
   arquivoOriginal: nome do arquivo na pasta "LP TRUFAS - FOTOS". */
window.LUVIT = {
  whatsapp: "5583986615695",
  whatsappTexto: "(83) 98661-5695",
  cidade: "João Pessoa, PB",
  pix: { chave: "+5583986615695", chaveTexto: "(83) 98661-5695", titular: "Anna Vitória", instituicao: "Mercado Pago" },
  precoPendente: "Valor a confirmar pelo WhatsApp",
  sabores: [
    { id: "brigadeiro", nome: "Brigadeiro", foto: "img/sabor-brigadeiro.webp", arquivoOriginal: "TRUFA DE BRIGADEIRO.png", preco: 5, peso: "45g", descricao: "Recheio cremoso de chocolate, do jeitinho do brigadeiro de festa, feito com chocolate 50%." },
    { id: "beijinho", nome: "Beijinho", foto: "img/sabor-beijinho.webp", arquivoOriginal: "TRUDA DE BEIJINHO.png", preco: 5, peso: "45g", descricao: "Creme de coco macio dentro da casquinha de chocolate." },
    { id: "maracuja", nome: "Maracujá", foto: "img/sabor-maracuja.webp", arquivoOriginal: "TRUDA DE MARACUJÁ.png", preco: 5, peso: "45g", descricao: "Creme de maracujá com sementinhas, azedinho na medida. Feito com a fruta: 100% natural, com pedaços de maracujá.", natural: true },
    { id: "limao", nome: "Limão", foto: "img/sabor-limao.webp", arquivoOriginal: "TRUFA DE LIMÃO.png", preco: 5, peso: "45g", descricao: "Creme de limão com raspas, leve e refrescante. Feito com a fruta: 100% natural, com pedaços de limão.", natural: true },
    { id: "pistache", nome: "Pistache", foto: "img/sabor-pistache.webp", arquivoOriginal: "TRUFA DE PISTACHE.png (casca recolorida para marrom chocolate)", preco: 6, peso: "45g", descricao: "Recheio de pistache na casquinha de chocolate. Feito com a fruta: 100% natural, com pedaços de pistache.", natural: true },
    { id: "morango-ninho", nome: "Geleia de Morango com Ninho", foto: "img/sabor-morango-ninho.webp", arquivoOriginal: "TRUFA GEIA DE MORANGO COM NINHO.png", preco: 5, peso: "45g", descricao: "Creme de leite Ninho com uma camada de geleia de morango. Feita com a fruta: 100% natural, com pedaços de morango.", natural: true },
    { id: "nutella-ninho", nome: "Nutella com Ninho", foto: "img/sabor-nutella-ninho.webp", arquivoOriginal: "TRUFA NUTELLA COM NINHO.png", preco: 5, peso: "45g", descricao: "Creme de leite Ninho coberto com Nutella." }
  ],
  embalagens: [
    { id: "padrao", nome: "Embalagem Padrão", foto: "img/embalagem-padrao.webp", arquivoOriginal: "EMBALAGEM PADRÃO.png", preco: 0, acrescimoPorTrufa: 0, capacidade: "Sob consulta" },
    { id: "presente", nome: "Embalagem Presente", foto: "img/embalagem-presente.webp", arquivoOriginal: "EMBALAGEM PRESENTE.png", preco: 0, acrescimoPorTrufa: 0.35, capacidade: "Sob consulta" },
    { id: "emb1", nome: "Embalagem 1", foto: "img/embalagem-1.webp", arquivoOriginal: "EMBALAGEM 1.png", preco: 0, acrescimoPorTrufa: 0, capacidade: "Sob consulta" },
    { id: "emb2", nome: "Embalagem 2", foto: "img/embalagem-2.webp", arquivoOriginal: "EMBALAGEM 2.png", preco: 0, acrescimoPorTrufa: 0, capacidade: "Sob consulta" },
    { id: "emb3", nome: "Embalagem 3", foto: "img/embalagem-3.webp", arquivoOriginal: "EMBALAGEM 3.png", preco: 0, acrescimoPorTrufa: 0, capacidade: "Sob consulta" },
    { id: "caixinha", nome: "Caixinha", foto: "img/embalagem-caixinha.webp", arquivoOriginal: "imagem enviada no chat (fundo branco removido)", preco: 2.5, acrescimoPorTrufa: 0, trufasExatas: 4, capacidade: "4 trufas" }
  ],
  personalizada: { nome: "Encomendas personalizadas", foto: "img/personalizada.webp", arquivoOriginal: "TRUFA PERSONALIDA.png", detalhes: "Sob consulta" }
};
