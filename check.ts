import { db } from './src/db/connection.js';
import { products, productVariants, prices } from './src/db/schema.js';
import { eq } from 'drizzle-orm';

async function main() {
  const badProductId = 'cb237f24-87c1-49a5-b382-4954f5556349';

  console.log('Deleting bad variants...');
  await db.delete(productVariants).where(eq(productVariants.productId, badProductId));

  console.log('Deleting bad product...');
  await db.delete(products).where(eq(products.id, badProductId));

  console.log('Done!');
  process.exit(0);
}
main();
