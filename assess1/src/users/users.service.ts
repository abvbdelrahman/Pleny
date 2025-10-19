/* eslint-disable */
import { HttpException, Inject, Injectable } from '@nestjs/common';
import mongoose, { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @Inject('USERS_MODEL')
    private usersModel: Model<any>,
    @Inject('FOLLOW_MODEL')
    private followsModel: Model<any>,
    @Inject('RESTAURANTS_MODEL')
    private restaurantsModel: Model<any>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<any> {
    return await this.usersModel.create(createUserDto);
  }

  async findUsersHaveSameFavoriteCuisine(userId: string): Promise<any> {
    if (!userId) throw new Error('userId is required');

    // 🧩 Step 1: Get target user's favorite cuisines
    const targetUser = await this.usersModel
      .findById(userId)
      .select('favoriteCuisines')
      .lean();

    if (
      // @ts-ignore
      !targetUser ||!Array.isArray(targetUser.favoriteCuisines) ||targetUser.favoriteCuisines.length === 0
    ) {
      throw new HttpException(
        'Target user not found or has no favorite cuisines',
        404,
      );
    }
// @ts-ignore
    const targetCuisines = targetUser.favoriteCuisines;

    // 🧩 Step 2 + 3: Aggregation to get similar users and restaurants they follow
    const pipeline :any[] = [
      {
        $match: { _id: new mongoose.Types.ObjectId(userId) },
      },
      {
        $project: { favoriteCuisines: 1 },
      },
      {
        $lookup: {
          from: 'users',
          let: { cuisines: '$favoriteCuisines', targetId: '$_id' },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $ne: ['$_id', '$$targetId'] },
                    {
                      $gt: [
                        {
                          $size: {
                            $setIntersection: [
                              '$favoriteCuisines',
                              '$$cuisines',
                            ],
                          },
                        },
                        0,
                      ],
                    },
                  ],
                },
              },
            },
            {
              $project: {
                fullName: 1,
                favoriteCuisines: 1,
                commonCount: {
                  $size: {
                    $setIntersection: ['$favoriteCuisines', '$$cuisines'],
                  },
                },
              },
            },
            { $sort: { commonCount: -1, fullName: 1 } },
          ],
          as: 'similarUsers',
        },
      },
      {
        $lookup: {
          from: 'follows',
          localField: 'similarUsers._id',
          foreignField: 'user',
          as: 'userFollows',
        },
      },
      {
        $lookup: {
          from: 'restaurants',
          localField: 'userFollows.restaurant',
          foreignField: '_id',
          as: 'recommendedRestaurants',
        },
      },
      {
        $project: {
          _id: 0,
          similarUsers: {
            _id: 1,
            fullName: 1,
            favoriteCuisines: 1,
            commonCount: 1,
          },
          recommendedRestaurants: {
            _id: 1,
            name: 1,
            cuisine: 1,
            slug: 1,
          },
        },
      },
    ];

    const result = await this.usersModel.aggregate(pipeline);
    return result[0] || { similarUsers: [], recommendedRestaurants: [] };
  }

  async findOne(id: string): Promise<any> {
    return await this.usersModel.findById(id);
  }

  async createFollow({ userId, restaurantId }): Promise<any> {
    return await this.followsModel.create({
      user: userId,
      restaurant: restaurantId,
    });
  }
}
