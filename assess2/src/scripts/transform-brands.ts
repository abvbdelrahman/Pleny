/* eslint-disable */
import mongoose from 'mongoose';
import BrandModel from '../models/brand.schema';
import { connectDB } from '../database/connection';

async function transformBrands() {
  await connectDB();
  const brands = await BrandModel.collection.find({}).toArray();
  console.log(`📦 Found ${brands.length} brands`);

  for (const brand of brands) {
    const updateData: any = {};

    // ✅ 1. brandName
    updateData.brandName =
      (brand as any).brandName ||
      (brand as any).name ||
      (brand as any).brand?.name ||
      'Unknown Brand';

    // ✅ 2. yearFounded
    let year =
      (brand as any).yearFounded ||
      (brand as any).yearCreated ||
      (brand as any).yearsFounded ||
      2000;

    const parsedYear = parseInt(year);
    updateData.yearFounded =
      !isNaN(parsedYear) && parsedYear >= 1600 && parsedYear <= new Date().getFullYear()
        ? parsedYear
        : 2000;

    // ✅ 3. headquarters
    updateData.headquarters =
      (brand as any).headquarters ||
      (brand as any).hqAddress ||
      'Unknown HQ';

    // ✅ 4. numberOfLocations
    let num =
      (brand as any).numberOfLocations ||
      (brand as any).branches ||
      1;
    const parsedNum = parseInt(num);
    updateData.numberOfLocations =
      !isNaN(parsedNum) && parsedNum >= 1 ? parsedNum : 1;

    // ✅ 5. حذف أي حقل مش موجود في السكيما
    const schemaKeys = ['brandName', 'yearFounded', 'headquarters', 'numberOfLocations', 'createdAt', 'updatedAt'];
    for (const key of Object.keys(brand)) {
      if (!schemaKeys.includes(key) && key !== '_id') {
        delete (brand as any)[key];
      }
    }

    // ✅ 6. التحقق من الفاليديشن قبل التحديث
    try {
      const temp = new BrandModel(updateData);
      await temp.validate();
      await BrandModel.updateOne({ _id: brand._id }, { $set: updateData, $unset: { otherFields: "" } });
      console.log(`✅ Updated brand: ${updateData.brandName}`);
    } catch (err: any) {
      console.error(`❌ Validation failed for ${brand._id}: ${err.message}`);
    }
  }

  console.log('\n🎯 Transformation completed successfully!');
  process.exit(0);
}

transformBrands();
