import { db } from './connection.js';
import { sql } from 'drizzle-orm';

async function runMigration() {
  console.log('Running custom migration for Stores & Visits...');

  const statements = [
    // 1. Create store_visits table if not exists
    `CREATE TABLE IF NOT EXISTS "store_visits" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
      "store_id" uuid NOT NULL,
      "visitor_id" uuid NOT NULL,
      "visit_date" timestamp DEFAULT now() NOT NULL,
      "notes" text NOT NULL,
      "created_at" timestamp DEFAULT now()
    )`,

    // 2. Increase contact column length on stores
    `ALTER TABLE "stores" ALTER COLUMN "contact" SET DATA TYPE varchar(256)`,

    // 3. Add district column to stores
    `ALTER TABLE "stores" ADD COLUMN IF NOT EXISTS "district" varchar(100)`,

    // 4. Add state column to stores
    `ALTER TABLE "stores" ADD COLUMN IF NOT EXISTS "state" varchar(100)`,

    // 5. Add foreign key constraint for storeId in store_visits
    `ALTER TABLE "store_visits" ADD CONSTRAINT "store_visits_store_id_stores_id_fk" 
     FOREIGN KEY ("store_id") REFERENCES "public"."stores"("id") ON DELETE cascade ON UPDATE no action`,

    // 6. Add foreign key constraint for visitorId in store_visits
    `ALTER TABLE "store_visits" ADD CONSTRAINT "store_visits_visitor_id_users_id_fk" 
     FOREIGN KEY ("visitor_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action`
  ];

  for (let i = 0; i < statements.length; i++) {
    const stmt = statements[i];
    try {
      console.log(`Executing step ${i + 1}...`);
      await db.execute(sql.raw(stmt));
      console.log(`✅ Step ${i + 1} succeeded.`);
    } catch (err: any) {
      // If constraint or column already exists, it is fine
      if (err.message.includes('already exists') || err.message.includes('already a foreign key')) {
        console.log(`ℹ️ Step ${i + 1} skipped (already applied): ${err.message}`);
      } else {
        console.error(`❌ Step ${i + 1} failed:`, err.message);
      }
    }
  }

  console.log('Migration process finished.');
  process.exit(0);
}

runMigration();
