import { connectDB } from '../database/connection';
import BrandModel from '../models/brand.schema';
import fs from 'fs';

export async function runExport(outputPath = './exported-brands.json') {
  await connectDB();
    const docs = await BrandModel.find().lean();
    fs.writeFileSync(outputPath, JSON.stringify(docs, null, 2), 'utf8');
    console.log(`Exported ${docs.length} documents to ${outputPath}`);
}

if (require.main === module) {
  runExport().catch(err => {
    console.error(err);
    process.exit(1);
  });
}
