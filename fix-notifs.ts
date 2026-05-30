import { db } from './src/db/connection.js';
import { notifications } from './src/db/schema.js';
import { eq } from 'drizzle-orm';

async function main() {
  const notifs = await db.select().from(notifications);
  for (const n of notifs) {
    if (n.message.includes('Order #') && !n.message.includes('ORD-')) {
       const regex = /#([a-f0-9\-]{36})/gi;
       const newMsg = n.message.replace(regex, (match, uuid) => `#ORD-${uuid.slice(0,8).toUpperCase()}`);
       if (newMsg !== n.message) {
          await db.update(notifications).set({ message: newMsg }).where(eq(notifications.id, n.id));
       }
    }
  }
  console.log('Fixed old notifications!');
  process.exit(0);
}
main();
