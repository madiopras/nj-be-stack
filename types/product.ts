/**
 * Types untuk domain product (contoh).
 */

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  image?: string | null;
  description?: string | null;
}

export interface ProductListItem extends Product {
  category?: string;
}
