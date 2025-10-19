/* eslint-disable prettier/prettier */
import { Connection } from 'mongoose';
import { userSchema } from './user.schema';

export const usersProviders = [
  {
    provide: 'USERS_MODEL',
    useFactory: (connection: Connection) =>
      connection.model('User', userSchema),
    inject: ['DATABASE_CONNECTION'],
  },
];