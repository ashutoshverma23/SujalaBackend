import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { db } from './connection.js';
import { users } from './schema.js';

async function seedAdmin() {
  console.log('Seeding initial admin user...');
  try {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    await db.insert(users).values({
      name: 'System Admin',
      mobile: '9999999999',
      password: hashedPassword,
      role: 'ADMIN',
      status: 'APPROVED'
    });

    console.log('✅ Admin seeded: mobile: 9999999999, password: admin123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Admin seed failed:', error);
    process.exit(1);
  }
}

seedAdmin();
