import { HydratedDocument, Schema } from 'mongoose';

export type RestaurantDocument = HydratedDocument<Restaurant>;

export class Restaurant {
  nameAr!: string;
  nameEn!: string;
  slug!: string;
  cuisines!: string[];
  location!: {
    type: 'Point';
    coordinates: [number, number];
  };
}

export const RestaurantSchema = new Schema<Restaurant>(
  {
    nameAr: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },
    nameEn: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },
    slug: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      lowercase: true,
    },
    cuisines: {
      type: [String],
      required: true,
      validate: {
        validator: (value: string[]) =>
          Array.isArray(value) && value.length >= 1 && value.length <= 3,
        message: 'Restaurant must have between 1 and 3 cuisines',
      },
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        required: true,
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        required: true,
        validate: {
          validator: (value: number[]) =>
            Array.isArray(value) && value.length === 2,
          message: 'Location coordinates must be [longitude, latitude]',
        },
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

RestaurantSchema.index({ location: '2dsphere' });
RestaurantSchema.index({ slug: 1 }, { unique: true });
