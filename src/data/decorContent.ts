export const WHATSAPP_NUMBER = "5538998862181";
export const PHONE_DISPLAY = "(38) 99886-2181";
export const PHONE_TEL = "tel:+5538998862181";
export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Rua+01%2C+Arinos+-+MG%2C+38680-000";

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  hero: "/src/assets/images/hero_party_decor_1796597060362.jpg",
  about: "/src/assets/images/about_floral_table_1796597061265.jpg",
  kits: "/src/assets/images/decor_kits_showcase_1796597061928.jpg",
  specialEvents: "/src/assets/images/gallery_special_events_1796597062756.jpg",
} as const;

export type CategoryFilter = "todas" | "aniversarios" | "chas-infantil" | "mesas-kits";

export interface CategoryPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface DecorCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  coverFit?: "cover" | "contain";
  filterGroup: Exclude<CategoryFilter, "todas">;
  photos: CategoryPhoto[];
  whatsappMessage: string;
  directWhatsAppUrl?: string;
  isSpecialHighlight?: boolean;
}

export const DECOR_CATEGORIES: DecorCategory[] = [
  {
    id: "aniversario",
    title: "Festas de aniversário",
    description:
      "Composições para comemorar aniversários com estilo, de produções florais em tons de rosa a temas personalizados.",
    image: "/images/marcia-decoracao-08.jpg",
    imageAlt:
      "Decoração de aniversário em tons de rosa com painel Happy Birthday, mesas cilíndricas e flores",
    coverFit: "contain",
    filterGroup: "aniversarios",
    photos: [
      {
        src: "/images/marcia-decoracao-08.jpg",
        alt: "Decoração rosa com painel arqueado Happy Birthday, mesas cilíndricas brancas e arranjos florais",
        caption: "Decoração rosa com painel Happy Birthday e cilindros",
      },
      {
        src: "/images/marcia-decoracao-03.jpg",
        alt: "Decoração temática do Flamengo com painel circular e arco de balões vermelhos e pretos",
        caption: "Decoração temática do Flamengo com balões vermelhos e pretos",
      },
    ],
    whatsappMessage:
      "Olá! Quero uma decoração de aniversário. Gostaria de consultar as opções disponíveis na Márcia Decorações.",
  },
  {
    id: "infantis",
    title: "Decorações infantis",
    description:
      "Variedade de temas infantis com painéis ilustrados, personagens queridos e arcos de balões coloridos.",
    image: "/images/marcia-decoracao-12.jpg",
    imageAlt:
      "Decoração infantil temática do Homem-Aranha com painel circular, balões vermelhos, azuis e pretos e cilindros",
    coverFit: "cover",
    filterGroup: "chas-infantil",
    photos: [
      {
        src: "/images/marcia-decoracao-12.jpg",
        alt: "Decoração infantil do Homem-Aranha com painel circular e balões vermelhos, azuis e pretos",
        caption: "Decoração infantil temática Homem-Aranha",
      },
      {
        src: "/images/marcia-decoracao-02.jpg",
        alt: "Decoração infantil temática Stitch com painel redondo e balões azuis e roxos",
        caption: "Decoração temática Stitch com balões azuis e roxos",
      },
      {
        src: "/images/marcia-decoracao-06.jpg",
        alt: "Decoração infantil com painel redondo de personagem de menina e cilindros",
        caption: "Decoração infantil com personagem de menina",
      },
      {
        src: "/images/marcia-decoracao-09.jpg",
        alt: "Decoração infantil colorida com painel ilustrado e cilindros temáticos",
        caption: "Decoração infantil colorida e temática",
      },
      {
        src: "/images/marcia-decoracao-10.jpg",
        alt: "Decoração infantil temática de princesas com painel redondo e suportes decorativos",
        caption: "Decoração temática de princesas",
      },
      {
        src: "/images/marcia-decoracao-11.jpg",
        alt: "Decoração infantil com personagem e arco de balões coloridos",
        caption: "Decoração infantil com personagem e balões coloridos",
      },
    ],
    whatsappMessage:
      "Olá! Quero conhecer as decorações infantis da Márcia Decorações para minha festa.",
  },
  {
    id: "cha-revelacao",
    title: "Chá revelação",
    description:
      "Cenário acolhedor com painel circular, ursinhos e balões em tons pastel de azul, rosa e verde.",
    image: "/images/marcia-decoracao-15.jpg",
    imageAlt:
      "Decoração de chá revelação Boy ou Girl com painel circular, ursinhos e balões em tons pastel de azul, rosa e verde",
    coverFit: "contain",
    filterGroup: "chas-infantil",
    photos: [
      {
        src: "/images/marcia-decoracao-15.jpg",
        alt: "Decoração de chá revelação Boy ou Girl com painel circular, ursinhos e balões em tons pastel",
        caption: "Decoração Boy ou Girl em tons pastel de azul, rosa e verde",
      },
    ],
    whatsappMessage:
      "Olá! Quero uma decoração para chá revelação. Gostaria de saber mais informações com a Márcia Decorações.",
  },
  {
    id: "cha-de-bebe",
    title: "Chá de bebê",
    description:
      "Composições delicadas e acolhedoras com ursinhos, balões em tons suaves e cilindros coordenados.",
    image: "/images/marcia-decoracao-14.jpg",
    imageAlt:
      "Decoração de chá de bebê Ursinho Azul com painel delicado, balões azuis e bege e cilindros decorativos",
    coverFit: "contain",
    filterGroup: "chas-infantil",
    photos: [
      {
        src: "/images/marcia-decoracao-14.jpg",
        alt: "Decoração de chá de bebê Ursinho Azul com painel delicado, balões azuis e bege e cilindros",
        caption: "Chá de bebê Ursinho Azul com balões azuis e bege",
      },
      {
        src: "/images/marcia-decoracao-04.jpg",
        alt: "Decoração de chá de bebê com ursinhos de pelúcia e balões rosa e azul",
        caption: "Chá de bebê com ursinhos e balões rosa e azul",
      },
    ],
    whatsappMessage:
      "Olá! Quero uma decoração para chá de bebê. Gostaria de consultar mais detalhes com a Márcia Decorações.",
  },
  {
    id: "mesas-decoradas",
    title: "Mesas decoradas",
    description:
      "Mesas postas sofisticadas, arcos florais e composições em branco, rosa e dourado para recepções especiais.",
    image: "/images/marcia-decoracao-13.jpg",
    imageAlt:
      "Mesa posta sofisticada com cadeiras douradas, toalha branca, arranjos florais e detalhes em rosa e dourado",
    coverFit: "contain",
    filterGroup: "mesas-kits",
    photos: [
      {
        src: "/images/marcia-decoracao-13.jpg",
        alt: "Mesa comprida com cadeiras douradas, toalhas brancas, arranjos florais e detalhes em rosa e dourado",
        caption: "Mesa posta sofisticada com cadeiras douradas e arranjos florais",
      },
    ],
    whatsappMessage:
      "Olá! Quero conhecer as mesas decoradas da Márcia Decorações.",
  },
  {
    id: "kits-decoracao",
    title: "Kits de decoração",
    description:
      "Exemplo de composição de kit decorativo com painel e cilindros coordenados para celebrar com praticidade.",
    image: "/images/marcia-decoracao-07.jpg",
    imageAlt:
      "Exemplo de kit decorativo de Ano Novo com painel redondo e cilindros brancos",
    coverFit: "cover",
    filterGroup: "mesas-kits",
    photos: [
      {
        src: "/images/marcia-decoracao-07.jpg",
        alt: "Kit decorativo de Ano Novo com painel Feliz Ano Novo e cilindros brancos",
        caption: "Exemplo de kit decorativo de Ano Novo com painel e cilindros brancos",
      },
    ],
    whatsappMessage:
      "Olá! Quero conhecer os kits de decoração disponíveis na Márcia Decorações.",
  },
  {
    id: "alguem-especial",
    title: "Decoração para Alguém Especial",
    description:
      "Surpreenda quem você ama com uma decoração especial, preparada para transformar momentos importantes em lembranças inesquecíveis.",
    image: "/images/marcia-decoracao-16.jpg",
    imageAlt:
      "Cesta presente especial com ursinho de pelúcia creme, buquê de rosas vermelhas, vinho, chocolates Ferrero Rocher e KitKat com laço de cetim bordô",
    coverFit: "cover",
    filterGroup: "mesas-kits",
    photos: [
      {
        src: "/images/marcia-decoracao-16.jpg",
        alt: "Cesta presente especial com ursinho de pelúcia creme, buquê de rosas vermelhas, vinho, chocolates Ferrero Rocher e KitKat com laço de cetim bordô",
        caption: "Decoração para Alguém Especial",
      },
    ],
    whatsappMessage:
      "Olá! Quero uma decoração para alguém especial da Márcia Decorações.",
    isSpecialHighlight: true,
  },
];

export type RealGalleryCategory =
  | "todas"
  | "elegantes"
  | "infantis"
  | "especiais";

export interface RealGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  categoryLabel: string;
  categories: Exclude<RealGalleryCategory, "todas">[];
  whatsappMessage: string;
}

export const REAL_GALLERY_ITEMS: RealGalleryItem[] = [
  {
    id: "real-01",
    src: "/images/marcia-decoracao-01.jpg",
    alt: "Decoração clássica realizada pela Márcia Decorações com flores brancas, folhagens verdes e mesas douradas",
    caption: "Composição clássica em branco, dourado e folhagens",
    categoryLabel: "Decorações elegantes",
    categories: ["elegantes"],
    whatsappMessage:
      "Olá! Gostei da decoração clássica com flores brancas e mesas douradas (Foto 01) e gostaria de consultar a disponibilidade.",
  },
  {
    id: "real-02",
    src: "/images/marcia-decoracao-02.jpg",
    alt: "Decoração infantil temática Stitch com painel redondo e arco de balões azuis e roxos",
    caption: "Decoração infantil temática Stitch com balões azuis e roxos",
    categoryLabel: "Festas infantis",
    categories: ["infantis"],
    whatsappMessage:
      "Olá! Gostei da decoração infantil temática do Stitch (Foto 02) e gostaria de consultar a disponibilidade.",
  },
  {
    id: "real-05",
    src: "/images/marcia-decoracao-05.jpg",
    alt: "Decoração com arco floral dourado, arranjos de flores e mesas elegantes",
    caption: "Arco floral com composição de mesas elegantes",
    categoryLabel: "Decorações elegantes",
    categories: ["elegantes"],
    whatsappMessage:
      "Olá! Gostei da decoração com arco floral e mesas elegantes (Foto 05) e gostaria de consultar a disponibilidade.",
  },
  {
    id: "real-04",
    src: "/images/marcia-decoracao-04.jpg",
    alt: "Decoração de chá de bebê e revelação com ursinhos de pelúcia e balões rosas e azuis",
    caption: "Chá de bebê com ursinhos e composição em rosa e azul",
    categoryLabel: "Celebrações especiais",
    categories: ["especiais"],
    whatsappMessage:
      "Olá! Gostei da decoração de chá de bebê com ursinhos e balões rosas e azuis (Foto 04) e gostaria de consultar a disponibilidade.",
  },
  {
    id: "real-08",
    src: "/images/marcia-decoracao-08.jpg",
    alt: "Decoração de aniversário em tons de rosa com painel arqueado, mesas cilíndricas brancas e flores",
    caption: "Aniversário sofisticado em rosa com cilindros e arranjos florais",
    categoryLabel: "Decorações elegantes",
    categories: ["elegantes"],
    whatsappMessage:
      "Olá! Gostei da decoração de aniversário rosa com mesas cilíndricas e flores (Foto 08) e gostaria de consultar a disponibilidade.",
  },
  {
    id: "real-03",
    src: "/images/marcia-decoracao-03.jpg",
    alt: "Decoração temática do Flamengo com painel redondo e balões vermelhos e pretos",
    caption: "Decoração temática Flamengo em vermelho e preto",
    categoryLabel: "Festas infantis",
    categories: ["infantis"],
    whatsappMessage:
      "Olá! Gostei da decoração temática do Flamengo (Foto 03) e gostaria de consultar a disponibilidade.",
  },
  {
    id: "real-10",
    src: "/images/marcia-decoracao-10.jpg",
    alt: "Decoração infantil com tema das Princesas, painel redondo ilustrado e suportes decorativos",
    caption: "Decoração infantil temática de Princesas",
    categoryLabel: "Festas infantis",
    categories: ["infantis"],
    whatsappMessage:
      "Olá! Gostei da decoração infantil com tema de Princesas (Foto 10) e gostaria de consultar a disponibilidade.",
  },
  {
    id: "real-06",
    src: "/images/marcia-decoracao-06.jpg",
    alt: "Decoração infantil temática com painel redondo de personagem e cilindros decorados",
    caption: "Decoração infantil temática com painel de personagem",
    categoryLabel: "Festas infantis",
    categories: ["infantis"],
    whatsappMessage:
      "Olá! Gostei da decoração infantil temática com painel de personagem (Foto 06) e gostaria de consultar a disponibilidade.",
  },
  {
    id: "real-09",
    src: "/images/marcia-decoracao-09.jpg",
    alt: "Decoração infantil colorida e temática com painel arco-íris e cilindros ilustrados",
    caption: "Decoração infantil colorida e personalizada",
    categoryLabel: "Festas infantis",
    categories: ["infantis"],
    whatsappMessage:
      "Olá! Gostei da decoração infantil colorida e temática (Foto 09) e gostaria de consultar a disponibilidade.",
  },
  {
    id: "real-11",
    src: "/images/marcia-decoracao-11.jpg",
    alt: "Decoração infantil temática com painel e arco de balões coloridos em laranja, preto, vermelho e amarelo",
    caption: "Decoração infantil temática com balões coloridos",
    categoryLabel: "Festas infantis",
    categories: ["infantis"],
    whatsappMessage:
      "Olá! Gostei da decoração infantil temática com balões coloridos (Foto 11) e gostaria de consultar a disponibilidade.",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Entre em contato",
    description: "Conte um pouco sobre sua comemoração.",
  },
  {
    number: "02",
    title: "Escolha sua decoração",
    description: "Conheça as opções disponíveis de kits e decorações.",
  },
  {
    number: "03",
    title: "Consulte as condições",
    description: "Converse conosco sobre valores, disponibilidade e detalhes.",
  },
  {
    number: "04",
    title: "Prepare sua comemoração",
    description: "Organize tudo para aproveitar seu momento especial.",
  },
];
