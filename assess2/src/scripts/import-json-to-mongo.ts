import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import { connectDB } from '../database/connection';
import BrandModel from '../models/brand.schema';

async function importFile(filePath: string): Promise<void> {
  try {
    const absolutePath = path.resolve(filePath);

    if (!fs.existsSync(absolutePath)) {
      throw new Error(`❌ File not found at path: ${absolutePath}`);
    }

    const rawData = fs.readFileSync(absolutePath, 'utf8');
    const parsedData = JSON.parse(rawData);

    if (!Array.isArray(parsedData)) {
      throw new Error('❌ Input JSON must be an array of documents');
    }

    await connectDB();

    console.log(`🚀 Starting import of ${parsedData.length} brand documents...\n`);

    for (const doc of parsedData) {
      try {
        // تحويل $oid إلى ObjectId إذا وُجد
        if (doc._id && doc._id.$oid) {
          doc._id = new mongoose.Types.ObjectId(doc._id.$oid);
        }

        // إدراج أو تحديث المستند بدون تحقق من المخطط
        await BrandModel.collection.updateOne(
          { _id: doc._id },
          { $set: doc },
          { upsert: true }
        );

        console.log(`✅ Imported brand with _id: ${doc._id}`);
      } catch (err) {
        console.error(`⚠️ Error importing document with id ${doc._id}:`, err);
      }
    }

    console.log('\n🎯 Import completed successfully!');
    process.exit(0);

  } catch (err) {
    console.error('❌ Error importing file:', err);
    process.exit(1);
  }
}

if (require.main === module) {
  const defaultPath = path.resolve(__dirname, '../../brands.json');
  const fileArg = process.argv[2] || defaultPath;
  importFile(fileArg);
}
