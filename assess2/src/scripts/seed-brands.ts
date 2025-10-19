// src/scripts/seed-brands.ts
import { faker } from '@faker-js/faker';
import { connectDB } from '../database/connection';
import BrandModel from '../models/brand.schema';

async function seedBrands() {
  await connectDB();

  console.log('🚀 Connected to MongoDB');

  // 👇 نضيف 10 براندات جديدة فقط بدون حذف القديم
  const brandsToInsert = Array.from({ length: 10 }).map(() => ({
    brandName: faker.company.name(),
    yearFounded: faker.number.int({ min: 1600, max: new Date().getFullYear() }),
    headquarters: faker.location.city(),
    numberOfLocations: faker.number.int({ min: 1, max: 5000 }),
  }));

  await BrandModel.insertMany(brandsToInsert);
  console.log('✅ Seeded 10 new valid brands without deleting old ones');

  process.exit(0);
}

seedBrands();
