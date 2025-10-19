/* eslint-disable */
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { RestaurantModule } from './restaurant/restaurant.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
  MongooseModule.forRoot(process.env.DATABASE_URL ?? ''),
    UsersModule, RestaurantModule,  DatabaseModule,
],
  controllers: [],
  providers: [],
})
export class AppModule {}
