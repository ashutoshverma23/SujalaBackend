import 'dotenv/config';
import { db } from './connection';
import { products, productVariants, lengths, widths, types } from './schema';

async function seed() {
  console.log('Seeding database with initial Mulch Film catalog...');

  try {
    // 1. Types
    await db.insert(types).values([
      { name: 'PLAIN' },
      { name: 'HOLE PUNCH' },
    ]);
    console.log('✅ Types inserted.');

    // 2. Lengths
    await db.insert(lengths).values([
      { valueM: 300, label: '300 Mtr' },
      { valueM: 365, label: '365 Mtr' },
      { valueM: 400, label: '400 Mtr' },
      { valueM: 500, label: '500 Mtr' },
      { valueM: 800, label: '800 Mtr' },
    ]);
    console.log('✅ Lengths inserted.');

    // 3. Widths
    await db.insert(widths).values([
      { valueMm: 750, label: '750MM / 2.5 Feet' },
      { valueMm: 915, label: '915MM / 3 Feet' },
      { valueMm: 1000, label: '1.0 Mtr / 3.29 Feet' },
      { valueMm: 1200, label: '1.2 Mtr / 4 Feet' },
      { valueMm: 1500, label: '1.5Mtr / 5 Feet' },
    ]);
    console.log('✅ Widths inserted.');

    // 4. Products
    const insertedProducts = await db.insert(products).values([
      { name: 'Silver - Black Mulch Film', category: 'Mulch Film' },
    ]).returning();
    const mulchFilmId = insertedProducts[0].id;
    console.log('✅ Product inserted.');

    // 5. Variants
    await db.insert(productVariants).values([
      { productId: mulchFilmId, name: 'Sujala 3' },
      { productId: mulchFilmId, name: 'Sujala 5' },
      { productId: mulchFilmId, name: 'Sujala 7' },
      { productId: mulchFilmId, name: 'Sujala 10' },
      { productId: mulchFilmId, name: 'Sujala 12' },
      { productId: mulchFilmId, name: 'Sujala Melon' },
      { productId: mulchFilmId, name: 'Onion / Garlic' },
    ]);
    console.log('✅ Variants inserted.');

    console.log('🎉 Seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seed();
