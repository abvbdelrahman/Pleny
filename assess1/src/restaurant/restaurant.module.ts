import { Module } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { RestaurantController } from './restaurant.controller';
import { restaurantsProviders } from './schema/restaurant.provider';
import { DatabaseModule } from 'src/database/database.module';
import { followsProviders } from './schema/follow.provider';
@Module({
  imports: [DatabaseModule],
  controllers: [RestaurantController],
  providers: [RestaurantService, ...restaurantsProviders, ...followsProviders],
  exports: [RestaurantService, ...restaurantsProviders, ...followsProviders],
})
export class RestaurantModule {}
