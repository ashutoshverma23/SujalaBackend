import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { db } from './connection.js';
import { users } from './schema.js';

async function seedAdmin() {
  console.log('Seeding initial admin user...');
  try {
    const hashedPassword = await bcrypt.hash('ashu123', 10);
    
    await db.insert(users).values({
      name: 'System Admin',
      mobile: '6398472576',
      password: hashedPassword,
      role: 'ADMIN',
      status: 'APPROVED'
    });

    console.log('✅ Admin seeded: mobile: 6398472576, password: ashu123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Admin seed failed:', error);
    process.exit(1);
  }
}

seedAdmin();
