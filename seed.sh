#!/bin/bash

echo "Starting database seeding..."

# Ensure we are in the backend directory
cd "$(dirname "$0")"

# Install dependencies if needed
# npm install

# Run all seeds
npx tsx src/db/seed.ts
npx tsx src/db/seed-admin.ts
npx tsx src/db/seed-prices.ts
npx tsx src/db/seed-rain-pipe.ts
npx tsx src/db/seed-laser-drip-pipe.ts
npx tsx src/db/seed-flat-drip.ts
npx tsx src/db/seed-flat-drip-10mil.ts
npx tsx src/db/seed-white-black.ts

echo "All seed files executed successfully!"
