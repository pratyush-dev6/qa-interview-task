import {
  Controller, Post, Delete, Get, Body, Param, BadRequestException,
} from '@nestjs/common';
import { UsersService } from './users.service';

interface SeedUserDto {
  email: string;
  password: string;
}

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('seed')
  seed(@Body() body: SeedUserDto) {
    if (!body || !body.email || !body.password) {
      throw new BadRequestException('email and password are required');
    }
    return this.usersService.seed(body.email, body.password);
  }

  @Delete('cleanup/:id')
  cleanup(@Param('id') id: string) {
    return this.usersService.cleanup(id);
  }

  @Get()
  list() {
    return this.usersService.list();
  }
}
