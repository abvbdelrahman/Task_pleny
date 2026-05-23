/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import {
  Inject,
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { USER_MODEL } from './user.providers';
import { UserDocument } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(@Inject(USER_MODEL) private readonly userModel: Model<UserDocument>) {}

  async create(createUserDto: CreateUserDto) {
    const newUser = new this.userModel(createUserDto);
    return newUser.save();
  }

  async findAll() {
    return this.userModel.find().exec();
  }

  async findOne(id: string) {
    const user = await this.userModel.findById(id).exec();
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true }).exec();
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async remove(id: string) {
    const user = await this.userModel.findByIdAndDelete(id).exec();
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async followRestaurant(userId: string, restaurantId: string) {
    const user = await this.userModel.findByIdAndUpdate(
      userId,
      { $addToSet: { followedRestaurants: restaurantId } },
      { new: true },
    );
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }
    return user;
  }

  async unfollowRestaurant(userId: string, restaurantId: string) {
    const user = await this.userModel.findByIdAndUpdate(
      userId,
      { $pull: { followedRestaurants: restaurantId } },
      { new: true },
    );
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }
    return user;
  }

  async getRecommendations(userId: string) {
    const sourceUser = await this.userModel.findById(userId).lean();
    if (!sourceUser) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    if (!Array.isArray(sourceUser.favoriteCuisines) || sourceUser.favoriteCuisines.length === 0) {
      throw new BadRequestException('Source user must have at least one favorite cuisine');
    }

    const results = await this.userModel
      .aggregate([
        {
          $match: {
            _id: { $ne: sourceUser._id },
            favoriteCuisines: { $in: sourceUser.favoriteCuisines },
          },
        },
        {
          $lookup: {
            from: 'restaurants',
            localField: 'followedRestaurants',
            foreignField: '_id',
            as: 'restaurants',
          },
        },
        {
          $group: {
            _id: null,
            users: {
              $push: {
                _id: '$_id',
                fullName: '$fullName',
                favoriteCuisines: '$favoriteCuisines',
                followedRestaurants: '$followedRestaurants',
              },
            },
            restaurants: { $addToSet: '$restaurants' },
          },
        },
        {
          $project: {
            _id: 0,
            users: 1,
            restaurants: {
              $reduce: {
                input: '$restaurants',
                initialValue: [],
                in: { $setUnion: ['$$value', '$$this'] },
              },
            },
          },
        },
      ])
      .exec();

    const recommendationResult = results[0] || { users: [], restaurants: [] };
    return {
      users: recommendationResult.users,
      restaurants: recommendationResult.restaurants,
    };
  }
}
