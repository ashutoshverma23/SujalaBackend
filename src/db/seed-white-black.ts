import 'dotenv/config';
import { db } from './connection.js';
import { products, productVariants, lengths, widths, types, prices } from './schema.js';

async function seedWhiteBlack() {
  console.log('Seeding White/Black Mulch Film...');

  try {
    // 1. Insert Product
    const insertedProducts = await db.insert(products).values([
      { name: 'White/Black Mulch Film', category: 'Mulch Film' },
    ]).returning();
    const wbProductId = insertedProducts[0].id;
    console.log('✅ Product inserted. ID:', wbProductId);

    // 2. Insert Variants
    const insertedVariants = await db.insert(productVariants).values([
      { productId: wbProductId, name: 'Sujala 5' },
      { productId: wbProductId, name: 'Sujala 7' },
      { productId: wbProductId, name: 'Sujala 10' },
      { productId: wbProductId, name: 'Sujala 12' },
    ]).returning();
    console.log('✅ Variants inserted.');

    // Fetch dependencies for IDs
    const allLengths = await db.select().from(lengths);
    const allWidths = await db.select().from(widths);
    const allTypes = await db.select().from(types);

    const lMap: any = {};
    allLengths.forEach(l => lMap[l.valueM] = l.id);

    const wMap: any = {};
    allWidths.forEach(w => wMap[w.valueMm] = w.id);

    const tMap: any = {};
    allTypes.forEach(t => tMap[t.name] = t.id);

    const vMap: any = {};
    insertedVariants.forEach(v => vMap[v.name] = v.id);

    const lenKeys = [300, 365, 400, 500, 800];
    const typeKeys = ['PLAIN', 'HOLE PUNCH'];

    const priceData: any = {
      'Sujala 5': {
        1000: [1165, 1220, 1335, 1390, 1440, 1495, 1780, 1855, 2850, 2950],
        1200: [1405, 1460, 1630, 1685, 1740, 1795, 2160, 2235, 3690, 3790],
      },
      'Sujala 7': {
        1000: [1280, 1335, 1490, 1545, 1570, 1625, 1925, 2000, 2955, 3055],
        1200: [1520, 1575, 1780, 1835, 1970, 2025, 2290, 2365, 3760, 3860],
      },
      'Sujala 10': {
        1000: [1560, 1615, 1855, 1910, 2010, 2065, 2565, 2640, 3925, 4025],
        1200: [1840, 1895, 2220, 2275, 2415, 2470, 2980, 3055, 4680, 4780],
      },
      'Sujala 12': {
        1000: [1820, 1875, 2235, 2290, 2390, 2445, 2965, 3040, 4665, 4765],
        1200: [2185, 2240, 2640, 2695, 2860, 2915, 3555, 3630, 5595, 5695],
      }
    };

    const pricesToInsert: any[] = [];

    for (const [vName, wObj] of Object.entries(priceData)) {
      const vId = vMap[vName];
      if (!vId) continue;

      for (const [wMmStr, priceArr] of Object.entries(wObj as Record<string, number[]>)) {
        const wId = wMap[Number(wMmStr)];
        if (!wId) continue;

        let idx = 0;
        for (const lenVal of lenKeys) {
          for (const typeVal of typeKeys) {
            const price = priceArr[idx];
            if (price !== null && price !== undefined) {
              pricesToInsert.push({
                variantId: vId,
                widthId: wId,
                lengthId: lMap[lenVal],
                typeId: tMap[typeVal],
                price: price,
              });
            }
            idx++;
          }
        }
      }
    }

    console.log(`Inserting ${pricesToInsert.length} prices...`);
    
    // Insert in chunks to avoid query limits
    const chunkSize = 50;
    for (let i = 0; i < pricesToInsert.length; i += chunkSize) {
      const chunk = pricesToInsert.slice(i, i + chunkSize);
      await db.insert(prices).values(chunk);
    }

    console.log('✅ White/Black Mulch Film seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedWhiteBlack();
