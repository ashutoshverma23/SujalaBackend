import 'dotenv/config';
import { Pool } from 'pg';

async function dropAll() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const client = await pool.connect();
  try {
    await client.query(`
      DROP TABLE IF EXISTS 
        cart_items, notifications, order_items, orders, kyc, 
        prices, product_variants, products, lengths, widths, types, 
        stores, farmers, users 
      CASCADE
    `);
    console.log('✅ All tables dropped successfully.');
  } finally {
    client.release();
    await pool.end();
  }
}

dropAll().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
