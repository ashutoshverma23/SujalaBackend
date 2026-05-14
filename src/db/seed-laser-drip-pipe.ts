import 'dotenv/config';
import { db } from './connection.js';
import { products, productVariants, lengths, widths, types, prices } from './schema.js';

/**
 * Laser Drip Pipe Product Seed
 *
 * ┌──────────────────────────────────────────────────────┐
 * │                  LASER DRIP PIPE                      │
 * ├────────┬────────────┬───────────┬───────┬────────────┤
 * │ Sr.No. │ Variant    │  Length   │  MRP  │ ROLLS/BAG  │
 * ├────────┼────────────┼───────────┼───────┼────────────┤
 * │   1    │   20 MM    │  200 Mtr  │  395  │     5      │
 * │   2    │   20 MM    │  400 Mtr  │  775  │     3      │
 * │   3    │   32 MM    │  100 Mtr  │  395  │     7      │
 * │   4    │   40 MM    │  100 Mtr  │  450  │     6      │
 * └────────┴────────────┴───────────┴───────┴────────────┘
 */

async function seedLaserDripPipe() {
  console.log('🌱 Seeding Laser Drip Pipe product...');

  try {
    // ── 1. Fetch existing dimension rows ──────────────────────────────────
    const allLengths = await db.select().from(lengths);
    const allWidths  = await db.select().from(widths);
    const allTypes   = await db.select().from(types);

    // ── 2. Ensure required lengths exist (100, 200, 400 Mtr) ─────────────
    const lMap: Record<number, string> = {};
    allLengths.forEach(l => { lMap[l.valueM] = l.id; });

    const requiredLengths = [
      { valueM: 100, label: '100 Mtr' },
      { valueM: 200, label: '200 Mtr' },
      // 400 Mtr already seeded
    ];
    for (const len of requiredLengths) {
      if (!lMap[len.valueM]) {
        const [ins] = await db.insert(lengths).values(len).returning();
        lMap[ins.valueM] = ins.id;
        console.log(`  ✅ Length added: ${len.label}`);
      } else {
        console.log(`  ⏭️  Length already exists: ${len.label}`);
      }
    }

    // ── 3. Ensure N/A width exists ────────────────────────────────────────
    let naWidth = allWidths.find(w => w.valueMm === 0);
    if (!naWidth) {
      const [ins] = await db.insert(widths).values({ valueMm: 0, label: 'N/A' }).returning();
      naWidth = ins;
      console.log('  ✅ N/A width inserted.');
    } else {
      console.log('  ⏭️  N/A width already exists.');
    }

    // ── 4. Ensure PLAIN type exists ───────────────────────────────────────
    let plainType = allTypes.find(t => t.name === 'PLAIN');
    if (!plainType) {
      const [ins] = await db.insert(types).values({ name: 'PLAIN' }).returning();
      plainType = ins;
      console.log('  ✅ PLAIN type inserted.');
    } else {
      console.log('  ⏭️  PLAIN type already exists.');
    }

    // ── 5. Insert Product ─────────────────────────────────────────────────
    const [product] = await db.insert(products).values({
      name: 'Laser Drip Pipe',
      category: 'Irrigation',
    }).returning();
    console.log(`  ✅ Product inserted: ${product.name} (ID: ${product.id})`);

    // ── 6. Insert Variants ────────────────────────────────────────────────
    const variantNames = ['20 MM', '32 MM', '40 MM'];
    const insertedVariants = await db.insert(productVariants).values(
      variantNames.map(name => ({ productId: product.id, name }))
    ).returning();
    console.log(`  ✅ Variants inserted: ${variantNames.join(', ')}`);

    const vMap: Record<string, string> = {};
    insertedVariants.forEach(v => { vMap[v.name] = v.id; });

    // Refresh length map after any inserts
    const freshLengths = await db.select().from(lengths);
    const freshLMap: Record<number, string> = {};
    freshLengths.forEach(l => { freshLMap[l.valueM] = l.id; });

    const wId = naWidth.id;
    const tId = plainType.id;

    // ── 7. Price entries ──────────────────────────────────────────────────
    // [ variantName, lengthValueM, priceINR ]
    const priceEntries: [string, number, number][] = [
      ['20 MM', 200, 395],
      ['20 MM', 400, 775],
      ['32 MM', 100, 395],
      ['40 MM', 100, 450],
    ];

    const pricesToInsert = priceEntries.map(([vName, lenM, price]) => ({
      variantId: vMap[vName],
      widthId:   wId,
      lengthId:  freshLMap[lenM],
      typeId:    tId,
      price,
    }));

    await db.insert(prices).values(pricesToInsert);
    console.log(`  ✅ ${pricesToInsert.length} prices inserted.`);

    console.log('\n🎉 Laser Drip Pipe seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedLaserDripPipe();
