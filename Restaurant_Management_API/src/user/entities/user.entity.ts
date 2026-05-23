/* eslint-disable */
import { HydratedDocument, Schema, Types } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

export class User {
  fullName!: string;
  favoriteCuisines!: string[];
  followedRestaurants!: Types.ObjectId[];
}

export const UserSchema = new Schema<User>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },
    favoriteCuisines: {
      type: [String],
      required: true,
      validate: {
        validator: (value: string[]) =>
          Array.isArray(value) && value.length > 0,
        message: 'User must have at least one favorite cuisine',
      },
    },
    followedRestaurants: {
      type: [Schema.Types.ObjectId],
      ref: 'Restaurant',
      default: [],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);
