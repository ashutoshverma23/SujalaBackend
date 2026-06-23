import { db } from './src/db/connection.js';
import { sql } from 'drizzle-orm';

async function main() {
  console.log('Running migration to add state column to discounts...');
  try {
    await db.execute(sql`ALTER TABLE discounts ADD COLUMN IF NOT EXISTS state VARCHAR(100);`);
    console.log('Migration successful!');
  } catch (err) {
    console.error('Migration failed:', err);
  }
  process.exit(0);
}
main();
