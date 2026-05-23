import { Mongoose } from 'mongoose';
import { User, UserSchema } from './entities/user.entity';

export const USER_MODEL = 'USER_MODEL';

export const userProviders = [
  {
    provide: USER_MODEL,
    useFactory: (connection: Mongoose) =>
      connection.model(User.name, UserSchema),
    inject: ['DATABASE_CONNECTION'],
  },
];
