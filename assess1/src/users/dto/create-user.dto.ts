/* eslint-disable */
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
export class CreateUserDto {
  @IsString({ message: 'name must be a string' })
  @MinLength(3, { message: 'min length of name is 3' })
  @MaxLength(30, { message: 'max length of name is 30' })
  @ApiProperty({ description: 'Full name of the user', minLength: 3, maxLength: 30 })
  fullName;

  @IsString({ message: 'favoriteCuisines must be a string' })
  @MinLength(3, { message: 'min length of favoriteCuisines is 3' })
  @MaxLength(30, { message: 'max length of favoriteCuisines is 30' })
  @ApiProperty({ description: "User's favorite cuisine", minLength: 3, maxLength: 30 })
  favoriteCuisines;

  @IsOptional()
  @ApiProperty({ description: 'Optional user id', required: false })
  userId: string;
}
