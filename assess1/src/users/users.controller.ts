/* eslint-disable */
import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created' })
  @ApiBody({ type: CreateUserDto })
  async create(@Body() createUserDto: CreateUserDto): Promise<any> {
    return await this.usersService.create(createUserDto);
  }

  @Get()
  async findUsersHaveSameFavoriteCuisine(
    @Body('userId') userId: string,
  ): Promise<any> {
    return await this.usersService.findUsersHaveSameFavoriteCuisine(userId);
  }

  @Post('/follow')
  @ApiOperation({ summary: 'Follow another user' })
  @ApiResponse({ status: 201, description: 'Follow created' })
  async createFollow(@Body() body: any) {
    return await this.usersService.createFollow(body);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by id' })
  @ApiResponse({ status: 200, description: 'User found' })
  findOne(@Param('id') id: string): Promise<any> {
    return this.usersService.findOne(id);
  }
}
