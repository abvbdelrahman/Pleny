/* eslint-disable*/
import { Inject, Injectable } from '@nestjs/common';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { Model } from 'mongoose';
import { buildQueryFilter } from 'src/utils/filter';

/*List Restaurants API List all restaurants and ability to filter by cuisine.
Get Restaurant Details API Retrieve specific restaurant details by ID or unique-name (slug).
Find Nearby Restaurants API Find nearby restaurants within a 1KM radius via MongoDB GeoSpatial Queries.*/
@Injectable()
export class RestaurantService {
  constructor(
    @Inject('RESTAURANTS_MODEL')
    private restaurantsModel: Model<any>,
  ) {}
  async create(createRestaurantDto: CreateRestaurantDto) {
    const { name, location, cuisine, slug } = createRestaurantDto;
    const newRestaurant = await new this.restaurantsModel({
      name,
      location,
      slug,
      cuisine,
    });
    return await newRestaurant.save();
  }
  async findAll(query?: any) {
    const filter = buildQueryFilter(query);

    return await this.restaurantsModel.find(filter).exec();
  }
  async findOne(id: string) {

    return await this.restaurantsModel.findById(id).exec();
  }
  async findOneBySlug(slug: string) {
    return await this.restaurantsModel.findOne({ slug }).exec();
  }
  async findNearby(lat: number, lng: number) {
    const distanceInMeters = 1000;

    return await this.restaurantsModel.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [lng, lat],
          },
          $maxDistance: distanceInMeters,
        },
      },
    });
  }
}
