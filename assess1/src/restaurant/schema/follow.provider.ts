/* eslint-disable prettier/prettier */
import { Connection } from 'mongoose';
import { followSchema } from './follow.schema';
export const followsProviders = [
  {
    provide: 'FOLLOW_MODEL',
    useFactory: (connection: Connection) =>
      connection.model('Follow', followSchema),
    inject: ['DATABASE_CONNECTION'],
  },
];