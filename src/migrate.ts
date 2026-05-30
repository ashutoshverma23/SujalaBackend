import { db } from './db/connection.js';
import { sql } from 'drizzle-orm';

async function main() {
  try {
    await db.execute(sql`ALTER TABLE farmers ADD COLUMN dob DATE;`);
    console.log('Migration complete');
  } catch (error) {
    console.error('Migration failed:', error);
  }
  process.exit(0);
}

main();
