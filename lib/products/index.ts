import { ProductDefinition } from '../types';
import { sneakerProduct } from './sneaker';
import { capProduct } from './cap';

export const PRODUCTS: readonly ProductDefinition[] = [sneakerProduct, capProduct];

export const DEFAULT_PRODUCT_ID = sneakerProduct.id;

export function getProductById(productId: string): ProductDefinition {
  return PRODUCTS.find((p) => p.id === productId) ?? sneakerProduct;
}

export { sneakerProduct, capProduct };
