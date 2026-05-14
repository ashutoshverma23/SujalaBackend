import 'dotenv/config';
import { db } from './connection.js';
import { products, productVariants, lengths, widths, types, prices } from './schema.js';

/**
 * 16 mm SUJALA FLAT DRIP 0.2mm (5 mil) — Product Seed
 *
 * ┌────────┬──────────────┬───────────┬───────┬───────────┬───────┐
 * │ Sr.No. │ Variant      │  Length   │  MRP  │  Length   │  MRP  │
 * ├────────┼──────────────┼───────────┼───────┼───────────┼───────┤
 * │   1    │ 16 x 4 x 20  │ 1000 Mtr  │ 1475  │  900 Mtr  │ 1365  │
 * │   2    │ 16 x 4 x 30  │ 1000 Mtr  │ 1400  │  900 Mtr  │ 1300  │
 * │   3    │ 16 x 4 x 40  │ 1000 Mtr  │ 1400  │  900 Mtr  │ 1300  │
 * │   4    │ 16 x 4 x 50  │ 1000 Mtr  │ 1400  │  900 Mtr  │ 1300  │
 * └────────┴──────────────┴───────────┴───────┴───────────┴───────┘
 */

async function seedFlatDrip() {
  console.log('🌱 Seeding 16 mm SUJALA FLAT DRIP 0.2mm (5 mil)...');

  try {
    // ── 1. Fetch existing dimension rows ──────────────────────────────────
    const allLengths = await db.select().from(lengths);
    const allWidths  = await db.select().from(widths);
    const allTypes   = await db.select().from(types);

    // ── 2. Ensure required lengths exist (900 Mtr, 1000 Mtr) ─────────────
    const lMap: Record<number, string> = {};
    allLengths.forEach(l => { lMap[l.valueM] = l.id; });

    const requiredLengths = [
      { valueM: 900,  label: '900 Mtr'  },
      { valueM: 1000, label: '1000 Mtr' },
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
      name: '16 mm SUJALA FLAT DRIP 0.2mm (5 mil)',
      category: 'Drip Irrigation',
    }).returning();
    console.log(`  ✅ Product inserted: ${product.name} (ID: ${product.id})`);

    // ── 6. Insert Variants ────────────────────────────────────────────────
    const variantNames = ['16 x 4 x 20', '16 x 4 x 30', '16 x 4 x 40', '16 x 4 x 50'];
    const insertedVariants = await db.insert(productVariants).values(
      variantNames.map(name => ({ productId: product.id, name }))
    ).returning();
    console.log(`  ✅ Variants inserted: ${variantNames.join(', ')}`);

    const vMap: Record<string, string> = {};
    insertedVariants.forEach(v => { vMap[v.name] = v.id; });

    const wId = naWidth.id;
    const tId = plainType.id;

    // ── 7. Price entries ──────────────────────────────────────────────────
    // [ variantName, lengthValueM, priceINR ]
    const priceEntries: [string, number, number][] = [
      ['16 x 4 x 20', 1000, 1475],
      ['16 x 4 x 20',  900, 1365],
      ['16 x 4 x 30', 1000, 1400],
      ['16 x 4 x 30',  900, 1300],
      ['16 x 4 x 40', 1000, 1400],
      ['16 x 4 x 40',  900, 1300],
      ['16 x 4 x 50', 1000, 1400],
      ['16 x 4 x 50',  900, 1300],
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

    console.log('\n🎉 16 mm SUJALA FLAT DRIP seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedFlatDrip();
