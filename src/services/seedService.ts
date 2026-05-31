
import { upsertTable } from './tableService';
import { upsertProduct } from './productService';
import { SEED_PRODUCTS, SEED_TABLES } from '../helpers/seedData';

export async function seedDatabase(): Promise<void> {
  await Promise.all([
    ...SEED_TABLES.map((t) => upsertTable(t)),
    ...SEED_PRODUCTS.map((p) => upsertProduct(p)),
  ]);
}
