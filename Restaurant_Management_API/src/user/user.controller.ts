import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@ApiTags('User')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new user' })
  @ApiBody({ type: CreateUserDto })
  @ApiResponse({
    status: 201,
    description: 'User created successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid input data',
  })
  async create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({
    status: 200,
    description: 'List of all users',
  })
  async findAll() {
    return this.userService.findAll();
  }

  @Get(':id/recommendations')
  @ApiOperation({ summary: 'Get restaurant recommendations for a user' })
  @ApiParam({ name: 'id', description: 'User MongoDB ID' })
  @ApiResponse({
    status: 200,
    description: 'User recommendations returned successfully',
  })
  async getRecommendations(@Param('id') id: string) {
    return this.userService.getRecommendations(id);
  }

  @Post(':id/follow/:restaurantId')
  @ApiOperation({ summary: 'Follow a restaurant' })
  @ApiParam({ name: 'id', description: 'User MongoDB ID' })
  @ApiParam({ name: 'restaurantId', description: 'Restaurant MongoDB ID' })
  @ApiResponse({
    status: 200,
    description: 'Restaurant followed successfully',
  })
  async followRestaurant(
    @Param('id') id: string,
    @Param('restaurantId') restaurantId: string,
  ) {
    return this.userService.followRestaurant(id, restaurantId);
  }

  @Post(':id/unfollow/:restaurantId')
  @ApiOperation({ summary: 'Unfollow a restaurant' })
  @ApiParam({ name: 'id', description: 'User MongoDB ID' })
  @ApiParam({ name: 'restaurantId', description: 'Restaurant MongoDB ID' })
  @ApiResponse({
    status: 200,
    description: 'Restaurant unfollowed successfully',
  })
  async unfollowRestaurant(
    @Param('id') id: string,
    @Param('restaurantId') restaurantId: string,
  ) {
    return this.userService.unfollowRestaurant(id, restaurantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({ name: 'id', description: 'User MongoDB ID' })
  @ApiResponse({
    status: 200,
    description: 'User found',
  })
  @ApiResponse({
    status: 404,
    description: 'User not found',
  })
  async findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update user by ID' })
  @ApiParam({ name: 'id', description: 'User MongoDB ID' })
  @ApiBody({ type: UpdateUserDto })
  @ApiResponse({
    status: 200,
    description: 'User updated successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'User not found',
  })
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(id, updateUserDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete user by ID' })
  @ApiParam({ name: 'id', description: 'User MongoDB ID' })
  @ApiResponse({
    status: 200,
    description: 'User deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'User not found',
  })
  async remove(@Param('id') id: string) {
    return this.userService.remove(id);
  }
}
