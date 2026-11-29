/* ------------------------------------------------------------------
   CONTEÚDO EDITÁVEL DO SITE
   Altere aqui os contatos e os projetos. Não é preciso mexer no resto.
------------------------------------------------------------------- */

const CONTATO = {
  // Só números: 55 + DDD + telefone. Ex.: "5511999999999"
  whatsapp: "",
  // Ex.: "contato@seudominio.com.br"
  email: "",
  // Usuário do Instagram, sem @
  instagram: "",
  // Ex.: "São Paulo, SP"
  cidade: "",
  // Registro profissional. Ex.: "A000000-0"
  cau: ""
};

/* categoria: "residencial", "interiores" ou "comercial"
   imagem:    foto ou ilustração (proporção 16:10, ex. 1600x1000 px)
   traco:     opcional. Desenho no mesmo enquadramento da imagem.
              Sem ele (""), o projeto mostra só a imagem.
   selo:      etiqueta do projeto. Troque ou deixe "" em obras reais.  */
const PROJETOS = [
  {
    titulo: "Casa Balanço",
    categoria: "residencial",
    selo: "Estudo ilustrativo",
    imagem: "assets/img/projetos/casa-balanco.svg",
    traco: "assets/img/projetos/casa-balanco-traco.svg",
    resumo: "Casa em terreno inclinado",
    texto: "O volume principal avança sobre a encosta e mexe pouco no terreno. A área social fica voltada para a vista, e a base de pedra guarda garagem e serviço.",
    ambientes: "Estar, jantar, varanda, 3 suítes, garagem",
    materiais: "Pedra, madeira ripada, concreto, vidro"
  },
  {
    titulo: "Apartamento Âmbar",
    categoria: "interiores",
    selo: "Estudo ilustrativo",
    imagem: "assets/img/projetos/apartamento-ambar.svg",
    traco: "assets/img/projetos/apartamento-ambar-traco.svg",
    resumo: "Sala de estar em apartamento urbano",
    texto: "Madeira ripada, azul profundo e luz indireta deixam a sala acolhedora sem competir com a vista da cidade.",
    ambientes: "Estar e canto de leitura",
    materiais: "Madeira ripada, linho, veludo"
  },
  {
    titulo: "Cozinha Ilha",
    categoria: "interiores",
    selo: "Estudo ilustrativo",
    imagem: "assets/img/projetos/cozinha-ilha.svg",
    traco: "assets/img/projetos/cozinha-ilha-traco.svg",
    resumo: "Cozinha integrada com ilha central",
    texto: "A ilha reúne preparo, refeições rápidas e conversa. A marcenaria vai até o teto e aproveita cada centímetro para guardar.",
    ambientes: "Cozinha e copa",
    materiais: "Marcenaria azul, pedra clara, metais dourados"
  },
  {
    titulo: "Casa Pátio",
    categoria: "residencial",
    selo: "Estudo ilustrativo",
    imagem: "assets/img/projetos/casa-patio.svg",
    traco: "assets/img/projetos/casa-patio-traco.svg",
    resumo: "Casa térrea em torno de um jardim",
    texto: "Dois blocos se ligam por uma sala envidraçada, com uma árvore no centro. A cobertura contínua protege do sol e une os espaços.",
    ambientes: "Estar, cozinha, 3 quartos, pátio, piscina",
    materiais: "Alvenaria clara, madeira, vidro"
  },
  {
    titulo: "Escritório Horizonte",
    categoria: "comercial",
    selo: "Estudo ilustrativo",
    imagem: "assets/img/projetos/escritorio-horizonte.svg",
    traco: "assets/img/projetos/escritorio-horizonte-traco.svg",
    resumo: "Recepção e sala de reunião",
    texto: "O painel de madeira recebe o visitante e apresenta a marca. A sala de reunião em vidro separa o som e mantém a luz.",
    ambientes: "Recepção, espera, reunião",
    materiais: "Madeira ripada, vidro, piso cimentício"
  },
  {
    titulo: "Café Esquina",
    categoria: "comercial",
    selo: "Estudo ilustrativo",
    imagem: "assets/img/projetos/cafe-esquina.svg",
    traco: "assets/img/projetos/cafe-esquina-traco.svg",
    resumo: "Cafeteria com fachada ativa",
    texto: "A vitrine larga e as mesas na calçada convidam quem passa. O toldo dá sombra e faz a fachada ser vista de longe.",
    ambientes: "Salão, balcão, mesas externas",
    materiais: "Madeira, metal pintado, vidro"
  }
];
