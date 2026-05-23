import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiQuery,
} from '@nestjs/swagger';
import { RestaurantService } from './restaurant.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';

@ApiTags('Restaurant')
@Controller('restaurant')
export class RestaurantController {
  constructor(private readonly restaurantService: RestaurantService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new restaurant' })
  @ApiBody({ type: CreateRestaurantDto })
  @ApiResponse({ status: 201, description: 'Restaurant created successfully' })
  async create(@Body() createRestaurantDto: CreateRestaurantDto) {
    return this.restaurantService.create(createRestaurantDto);
  }

  @Get()
  @ApiOperation({ summary: 'List restaurants with optional cuisine filter' })
  @ApiQuery({ name: 'cuisine', required: false, description: 'Filter restaurants by cuisine' })
  @ApiResponse({ status: 200, description: 'List of restaurants' })
  async findAll(@Query('cuisine') cuisine?: string) {
    return this.restaurantService.findAll(cuisine);
  }

  @Get('nearby')
  @ApiOperation({ summary: 'Find nearby restaurants within 1 KM radius' })
  @ApiQuery({ name: 'latitude', required: true, description: 'Latitude of the search point' })
  @ApiQuery({ name: 'longitude', required: true, description: 'Longitude of the search point' })
  @ApiResponse({ status: 200, description: 'Restaurants near the requested location' })
  async findNearby(
    @Query('latitude') latitude: string,
    @Query('longitude') longitude: string,
  ) {
    return this.restaurantService.findNearby(
      Number(latitude),
      Number(longitude),
    );
  }

  @Get(':idOrSlug')
  @ApiOperation({ summary: 'Get restaurant details by ID or slug' })
  @ApiParam({ name: 'idOrSlug', description: 'Restaurant ID or slug' })
  @ApiResponse({ status: 200, description: 'Restaurant details' })
  async findOne(@Param('idOrSlug') idOrSlug: string) {
    return this.restaurantService.findOneByIdOrSlug(idOrSlug);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update restaurant by ID' })
  @ApiParam({ name: 'id', description: 'Restaurant ID' })
  @ApiBody({ type: UpdateRestaurantDto })
  @ApiResponse({ status: 200, description: 'Restaurant updated successfully' })
  async update(
    @Param('id') id: string,
    @Body() updateRestaurantDto: UpdateRestaurantDto,
  ) {
    return this.restaurantService.update(id, updateRestaurantDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete restaurant by ID' })
  @ApiParam({ name: 'id', description: 'Restaurant ID' })
  @ApiResponse({ status: 200, description: 'Restaurant deleted successfully' })
  async remove(@Param('id') id: string) {
    return this.restaurantService.remove(id);
  }
}
