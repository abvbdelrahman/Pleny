/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  BadRequestException,
  ParseFloatPipe,
} from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('restaurants')
@Controller('restaurants')
export class RestaurantController {
  constructor(private readonly restaurantService: RestaurantService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new restaurant' })
  @ApiResponse({ status: 201, description: 'Restaurant created' })
  @ApiBody({ type: CreateRestaurantDto })
  async create(@Body() createRestaurantDto: CreateRestaurantDto): Promise<any> {
    return await this.restaurantService.create(createRestaurantDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all restaurants' })
  async getAllRestaurants(@Query() query: any): Promise<any> {
    return await this.restaurantService.findAll(query);
  }

  @Get('nearby')
  @ApiOperation({ summary: 'Find nearby restaurants by lat/lng' })
  @ApiQuery({ name: 'lat', required: true })
  @ApiQuery({ name: 'lng', required: true })
  async findNearby(
    @Query('lat', ParseFloatPipe) lat: number,
    @Query('lng', ParseFloatPipe) lng: number,
  ): Promise<any> {
    // ParseFloatPipe will validate and convert. Just ensure presence.
    if (lat === undefined || lng === undefined) {
      throw new BadRequestException('lat and lng are required');
    }
    return await this.restaurantService.findNearby(lat, lng);
  }

  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get restaurant by slug' })
  findOneBySlug(@Param('slug') slug: string) {
    return this.restaurantService.findOneBySlug(slug);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get restaurant by id' })
  findOneById(@Param('id') id: string) {
    return this.restaurantService.findOne(id);
  }
}
