import heroImg from '../assets/hero.jpg';
import p1Img from '../assets/p1.jpg';
import p2Img from '../assets/p2.jpg';
import p3Img from '../assets/p3.jpg';
import p4Img from '../assets/p4.jpg';

export interface Product {
  id: string;
  productId?: string;
  name: string;
  title?: string;
  text?: string;
  price: number;
  category?: string;
  image: string;
  tag?: string;
  summary?: string;
  description?: string;
}

export const WHATSAPP_NUMBER = '5521999999999';

export const COLLECTION: Product[] = [
  {
    id: 'conjunto-tropical',
    productId: 'conjunto-tropical',
    name: 'Conjunto Tropical Verão',
    title: 'Conjunto Tropical Verão',
    text: 'Conjunto moda praia da Coleção Verão 2026 com ajuste confortável e acabamento reforçado.',
    price: 129.9,
    category: 'Conjuntos',
    image: heroImg,
    tag: 'Destaque',
    summary: 'Tecido leve com secagem rápida',
    description: 'Conjunto moda praia da Coleção Verão 2026 com ajuste confortável e acabamento reforçado.',
  },
  {
    id: 'biquini-sol',
    productId: 'biquini-sol',
    name: 'Biquíni Sol Dourado',
    title: 'Biquíni Sol Dourado',
    text: 'Peça pensada para praia e piscina, com forro macio e proteção UV.',
    price: 89.9,
    category: 'Biquínis',
    image: p1Img,
    tag: 'Novo',
    summary: 'Modelagem anatômica',
    description: 'Peça pensada para praia e piscina, com forro macio e proteção UV.',
  },
  {
    id: 'saida-areia',
    productId: 'saida-areia',
    name: 'Saída de Praia Areia',
    title: 'Saída de Praia Areia',
    text: 'Ideal para compor o look pós-praia com praticidade.',
    price: 99.9,
    category: 'Saídas',
    image: p2Img,
    tag: 'Mais vendido',
    summary: 'Caimento solto e fresco',
    description: 'Ideal para compor o look pós-praia com praticidade.',
  },
  {
    id: 'mai-litoral',
    productId: 'mai-litoral',
    name: 'Maiô Litoral',
    title: 'Maiô Litoral',
    text: 'Modelagem clássica com toque suave e alta durabilidade.',
    price: 119.9,
    category: 'Maiôs',
    image: p3Img,
    summary: 'Sustentação firme',
    description: 'Modelagem clássica com toque suave e alta durabilidade.',
  },
  {
    id: 'kit-praia',
    productId: 'kit-praia',
    name: 'Kit Praia Completo',
    title: 'Kit Praia Completo',
    text: 'Combinação pronta para quem quer praticidade na viagem.',
    price: 159.9,
    category: 'Kits',
    image: p4Img,
    summary: 'Combinação pronta',
    description: 'Conjunto selecionado para quem quer praticidade na viagem.',
  },
];

export const PRODUCTS: Product[] = COLLECTION;
export const CATALOG: Product[] = COLLECTION;

export function whatsappLink(
  textOrProduct?: string | Product,
  extra?: string,
): string {
  let message = 'Olá, quero atendimento sobre a Coleção Verão 2026.';

  if (typeof textOrProduct === 'string') {
    message = extra ? `${textOrProduct} - ${extra}` : textOrProduct;
  } else if (textOrProduct) {
    const label = textOrProduct.title ?? textOrProduct.name;
    message = extra
      ? `Olá, tenho interesse em ${label} (${extra}).`
      : `Olá, tenho interesse no produto ${label} (R$ ${textOrProduct.price.toFixed(2)}).`;
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
