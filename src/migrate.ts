import { db } from './db/connection.js';
import { sql } from 'drizzle-orm';

async function main() {
  try {
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS price_lists (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        title VARCHAR(256) NOT NULL,
        pdf_url TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('Migration complete');
  } catch (error) {
    console.error('Migration failed:', error);
  }
  process.exit(0);
}

main();
