import type { Product, CartItem } from '@/types';

interface ProductInput extends Partial<Product> {
  color?: any;
  size?: number;
}

export function generateCartProduct(product: ProductInput): CartItem {
  return {
    id: product.id as number,
    name: product.title || '',
    slug: product.slug,
    description: product.description,
    image: product.thumbnail || '',
    color: product.color || null,
    price: product.price || 0,
    salePrice: product.sale_price,
    quantity: 1,
    size: product.size || 0,
  };
}
