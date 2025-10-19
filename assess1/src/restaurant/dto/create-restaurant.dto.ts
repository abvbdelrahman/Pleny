/* eslint-disable */
import {
  IsString,
  IsNotEmpty,
  IsArray,
  ArrayMinSize,
  ArrayMaxSize,
  IsEnum,
  ValidateNested,
  IsObject,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

enum CuisineType {
  Fried = 'Fried',
  Asian = 'Asian',
  Burgers = 'Burgers',
}

class RestaurantNameDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'مطعم' })
  arabic: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Restaurant' })
  english: string;
}

class LocationDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Point' })
  type: 'Point';

  @IsArray()
  @ArrayMinSize(2)
  @ArrayMaxSize(2)
  @IsNumber({}, { each: true })
  @ApiProperty({ type: [Number], example: [24.7136, 46.6753] })
  coordinates: number[];
}

export class CreateRestaurantDto {
  @ValidateNested()
  @Type(() => RestaurantNameDto)
  @ApiProperty({ type: RestaurantNameDto })
  name: RestaurantNameDto;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'best-fried-chicken' })
  slug: string;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(3)
  @IsEnum(CuisineType, { each: true })
  @ApiProperty({ isArray: true, enum: CuisineType })
  cuisine: CuisineType[];

  @IsObject()
  @ValidateNested()
  @Type(() => LocationDto)
  @ApiProperty({ type: LocationDto })
  location: LocationDto;
}
