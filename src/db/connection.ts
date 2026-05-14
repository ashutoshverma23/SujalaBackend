// src/db/connection.js
import 'dotenv/config';
import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    // ssl: { rejectUnauthorized: false } // enable if using remote DB with SSL
    
    // Connection pool settings to prevent ECONNRESET errors
    max: 10,                      // Maximum number of connections in pool
    idleTimeoutMillis: 30000,     // Close idle connections after 30 seconds
    connectionTimeoutMillis: 5000, // Fail fast if cannot connect in 5 seconds
});

// Handle pool errors gracefully
pool.on('error', (err, client) => {
    console.error('Unexpected error on idle client:', err);
});

export const db = drizzle(pool);
export default db;
