import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Model } from 'mongoose';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { RESTAURANT_MODEL } from './restaurant.providers';
import { RestaurantDocument } from './entities/restaurant.entity';

@Injectable()
export class RestaurantService {
  constructor(
    @Inject(RESTAURANT_MODEL)
    private readonly restaurantModel: Model<RestaurantDocument>,
  ) {}

  async create(createRestaurantDto: CreateRestaurantDto): Promise<RestaurantDocument> {
    const { latitude, longitude, ...data } = createRestaurantDto;
    const restaurant = new this.restaurantModel({
      ...data,
      location: { type: 'Point', coordinates: [longitude, latitude] },
    });
    return restaurant.save();
  }

  async findAll(cuisine?: string): Promise<RestaurantDocument[]> {
    const filter = cuisine ? { cuisines: cuisine } : {};
    return this.restaurantModel.find(filter).exec();
  }

  async findOneByIdOrSlug(idOrSlug: string): Promise<RestaurantDocument> {
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(idOrSlug);
    const query = isObjectId
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };
    const restaurant = await this.restaurantModel.findOne(query).exec();
    if (!restaurant) {
      throw new NotFoundException(`Restaurant ${idOrSlug} not found`);
    }
    return restaurant;
  }

  async findNearby(
    latitude: number,
    longitude: number,
    maxDistance = 1000,
  ): Promise<RestaurantDocument[]> {
    if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
      throw new BadRequestException('Invalid latitude or longitude');
    }

    return this.restaurantModel
      .find({
        location: {
          $near: {
            $geometry: { type: 'Point', coordinates: [longitude, latitude] },
            $maxDistance: maxDistance,
          },
        },
      })
      .exec();
  }

  async update(
    id: string,
    updateRestaurantDto: UpdateRestaurantDto,
  ): Promise<RestaurantDocument> {
    const update: any = { ...updateRestaurantDto };
    if (
      updateRestaurantDto.latitude !== undefined ||
      updateRestaurantDto.longitude !== undefined
    ) {
      const current = await this.restaurantModel.findById(id).exec();
      if (!current) {
        throw new NotFoundException(`Restaurant with ID ${id} not found`);
      }
      const latitude =
        updateRestaurantDto.latitude ?? current.location.coordinates[1];
      const longitude =
        updateRestaurantDto.longitude ?? current.location.coordinates[0];
      update.location = { type: 'Point', coordinates: [longitude, latitude] };
      delete update.latitude;
      delete update.longitude;
    }

    const restaurant = await this.restaurantModel
      .findByIdAndUpdate(id, update, { new: true })
      .exec();
    if (!restaurant) {
      throw new NotFoundException(`Restaurant with ID ${id} not found`);
    }
    return restaurant;
  }

  async remove(id: string): Promise<RestaurantDocument> {
    const restaurant = await this.restaurantModel.findByIdAndDelete(id).exec();
    if (!restaurant) {
      throw new NotFoundException(`Restaurant with ID ${id} not found`);
    }
    return restaurant;
  }
}
