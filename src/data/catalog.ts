export interface Product {
  id: string;
  name: string;
  price: number;
  category?: string;
  image?: string;
}

export const PRODUCTS: Product[] = [];
export const CATALOG: Product[] = [];

