import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsArray,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Ahmad Ali', description: 'Full name of the user' })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  fullName: string;

  @ApiProperty({
    example: ['Fried', 'Asian'],
    description: 'Favorite cuisines for the user',
    type: [String],
  })
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  favoriteCuisines: string[];

  @ApiProperty({
    example: ['640b8f12e1d5d1a5f8c9a701'],
    description: 'Optional restaurants followed by the user',
    required: false,
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsMongoId({ each: true })
  followedRestaurants?: string[];
}
