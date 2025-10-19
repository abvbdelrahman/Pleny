/* eslint-disable prettier/prettier */
import * as mongoose from 'mongoose';

export const databaseProviders = [
  {
    provide: 'DATABASE_CONNECTION',
    useFactory: async (): Promise<typeof mongoose> => {
      const mongoUri = process.env.DATABASE_URL;
      if (!mongoUri) {
        // Fail early with a clear message so developers know to set env var
        throw new Error('DATABASE_URL environment variable is not set');
      }
      return mongoose.connect(mongoUri);
    },
  },
];
