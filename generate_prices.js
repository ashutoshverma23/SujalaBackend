import fs from 'fs';

const priceData = {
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

const lenKeys = [300, 365, 400, 500, 800];
const typeKeys = ['PLAIN', 'HOLE PUNCH'];

let sql = `INSERT INTO prices (variant_id, width_id, length_id, type_id, price) VALUES\n`;
let values = [];

for (const [vName, wObj] of Object.entries(priceData)) {
  for (const [wMmStr, priceArr] of Object.entries(wObj)) {
    let idx = 0;
    for (const lenVal of lenKeys) {
      for (const typeVal of typeKeys) {
        const price = priceArr[idx];
        if (price !== null && price !== undefined) {
          values.push(`  (
    (SELECT id FROM product_variants WHERE name = '${vName}' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = ${wMmStr} LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = ${lenVal} LIMIT 1),
    (SELECT id FROM types WHERE name = '${typeVal}' LIMIT 1),
    ${price}
  )`);
        }
        idx++;
      }
    }
  }
}

sql += values.join(',\n') + ';';
fs.writeFileSync('d:/jaydeep/backend/gen_prices.sql', sql);
console.log('done');
