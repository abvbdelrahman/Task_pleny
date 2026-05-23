import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsLatitude,
  IsLongitude,
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateRestaurantDto {
  @ApiProperty({
    example: 'مطعم السعادة',
    description: 'Restaurant Arabic name',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  nameAr: string;

  @ApiProperty({
    example: 'Happiness Restaurant',
    description: 'Restaurant English name',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  nameEn: string;

  @ApiProperty({
    example: 'happiness-restaurant',
    description: 'Unique slug name',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  slug: string;

  @ApiProperty({
    example: ['Fried', 'Burgers'],
    description: 'Restaurant cuisines',
    type: [String],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(3)
  @IsString({ each: true })
  cuisines: string[];

  @ApiProperty({
    example: 31.2304,
    description: 'Latitude coordinate',
  })
  @IsLatitude()
  latitude: number;

  @ApiProperty({
    example: 29.9765,
    description: 'Longitude coordinate',
  })
  @IsLongitude()
  longitude: number;
}
