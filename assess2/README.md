# Brand Data Transform

Simple TypeScript project that seeds a `brands.json` file with fake brands and provides a transform script to normalize and export them.

Commands:

- npm install
- npm run mongo:import
- npm run transform 
- npm run seed
- npm run mongo:export

Files:
- src/database/connection.ts - simple JSON file reader/writer
- src/models/brand.schema.ts - TypeScript Brand type + Ajv schema
- src/scripts/seed-brands.ts - populates brands.json
- src/scripts/transform-brands.ts - reads brands.json and outputs transformed data
