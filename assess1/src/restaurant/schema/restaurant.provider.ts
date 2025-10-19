/* eslint-disable prettier/prettier */
import { Connection } from 'mongoose';
import { restaurantSchema } from './restaurant.schema';
export const restaurantsProviders = [
  {
    provide: 'RESTAURANTS_MODEL',
    useFactory: (connection: Connection) =>
      connection.model('Restaurant', restaurantSchema),
    inject: ['DATABASE_CONNECTION'],
  },
];