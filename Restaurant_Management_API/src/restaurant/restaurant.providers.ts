import { Mongoose } from 'mongoose';
import { Restaurant, RestaurantSchema } from './entities/restaurant.entity';

export const RESTAURANT_MODEL = 'RESTAURANT_MODEL';

export const restaurantProviders = [
  {
    provide: RESTAURANT_MODEL,
    useFactory: (connection: Mongoose) =>
      connection.model(Restaurant.name, RestaurantSchema),
    inject: ['DATABASE_CONNECTION'],
  },
];
