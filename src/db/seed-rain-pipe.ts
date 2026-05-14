import 'dotenv/config';
import { db } from './connection.js';
import { products, productVariants, lengths, widths, types, prices } from './schema.js';

/**
 * Rain Pipe Product Seed
 *
 * Price list from catalogue:
 * ┌──────────────────────────────────────────────────────┐
 * │                     RAIN PIPE                         │
 * ├────────┬────────────┬───────────┬───────┬────────────┤
 * │ Sr.No. │ Variant    │  Length   │  MRP  │ ROLLS/BAG  │
 * ├────────┼────────────┼───────────┼───────┼────────────┤
 * │   1    │   20 MM    │  200 Mtr  │  375  │     5      │
 * │   2    │   20 MM    │  400 Mtr  │  740  │     3      │
 * │   3    │   32 MM    │  100 Mtr  │  375  │     7      │
 * │   4    │   40 MM    │  100 Mtr  │  430  │     6      │
 * └────────┴────────────┴───────────┴───────┴────────────┘
 *
 * Strategy:
 *  - Rain Pipe does not use Width or Type axes.
 *  - We reuse the existing PLAIN type and add a single
 *    "N/A" width row to satisfy the prices table FK.
 *  - Lengths 100 Mtr and 200 Mtr are inserted if absent.
 */

async function seedRainPipe() {
  console.log('🌱 Seeding Rain Pipe product...');

  try {
    // ── 1. Ensure required lengths exist ──────────────────────────────────
    const allLengths = await db.select().from(lengths);
    const existingLengthValues = new Set(allLengths.map(l => l.valueM));

    const requiredLengths = [
      { valueM: 100, label: '100 Mtr' },
      { valueM: 200, label: '200 Mtr' },
      // 400 Mtr already exists in the original seed (valueM: 400)
    ];

    for (const len of requiredLengths) {
      if (!existingLengthValues.has(len.valueM)) {
        await db.insert(lengths).values(len);
        console.log(`  ✅ Length added: ${len.label}`);
      } else {
        console.log(`  ⏭️  Length already exists: ${len.label}`);
      }
    }

    // ── 2. Ensure a "N/A" width exists for Rain Pipe ──────────────────────
    const allWidths = await db.select().from(widths);
    let naWidth = allWidths.find(w => w.valueMm === 0);

    if (!naWidth) {
      const [inserted] = await db.insert(widths).values({
        valueMm: 0,
        label: 'N/A',
      }).returning();
      naWidth = inserted;
      console.log('  ✅ N/A width inserted.');
    } else {
      console.log('  ⏭️  N/A width already exists.');
    }

    // ── 3. Ensure PLAIN type exists ───────────────────────────────────────
    const allTypes = await db.select().from(types);
    let plainType = allTypes.find(t => t.name === 'PLAIN');

    if (!plainType) {
      const [inserted] = await db.insert(types).values({ name: 'PLAIN' }).returning();
      plainType = inserted;
      console.log('  ✅ PLAIN type inserted.');
    } else {
      console.log('  ⏭️  PLAIN type already exists.');
    }

    // ── 4. Insert Product ─────────────────────────────────────────────────
    const [rainPipeProduct] = await db.insert(products).values({
      name: 'Rain Pipe',
      category: 'Irrigation',
    }).returning();
    console.log(`  ✅ Product inserted: ${rainPipeProduct.name} (ID: ${rainPipeProduct.id})`);

    // ── 5. Insert Variants (diameter sizes) ───────────────────────────────
    const variantNames = ['20 MM', '32 MM', '40 MM'];
    const insertedVariants = await db.insert(productVariants).values(
      variantNames.map(name => ({ productId: rainPipeProduct.id, name }))
    ).returning();
    console.log(`  ✅ Variants inserted: ${variantNames.join(', ')}`);

    const vMap: Record<string, string> = {};
    insertedVariants.forEach(v => { vMap[v.name] = v.id; });

    // ── 6. Build fresh length map ─────────────────────────────────────────
    const freshLengths = await db.select().from(lengths);
    const lMap: Record<number, string> = {};
    freshLengths.forEach(l => { lMap[l.valueM] = l.id; });

    const wId = naWidth.id;
    const tId = plainType.id;

    // ── 7. Price entries ──────────────────────────────────────────────────
    //  Format: [ variantName, lengthValueM, priceINR ]
    const priceEntries: [string, number, number][] = [
      ['20 MM', 200, 375],
      ['20 MM', 400, 740],
      ['32 MM', 100, 375],
      ['40 MM', 100, 430],
    ];

    const pricesToInsert = priceEntries.map(([vName, lenM, price]) => ({
      variantId: vMap[vName],
      widthId:   wId,
      lengthId:  lMap[lenM],
      typeId:    tId,
      price,
    }));

    await db.insert(prices).values(pricesToInsert);
    console.log(`  ✅ ${pricesToInsert.length} prices inserted.`);

    console.log('\n🎉 Rain Pipe seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedRainPipe();
