import { Module } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { RestaurantController } from './restaurant.controller';
import { DatabaseModule } from 'src/database/database.module';
import { restaurantProviders } from './restaurant.providers';

@Module({
  imports: [DatabaseModule],
  controllers: [RestaurantController],
  providers: [RestaurantService, ...restaurantProviders],
})
export class RestaurantModule {}
