import { Controller, Get, Param, UseGuards, Request, Query, Patch, Body, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @Roles('ADMIN')
  async list(@Query('page') page = '1', @Query('limit') limit = '20') {
    return this.usersService.list(+page, +limit);
  }

  @Get(':id')
  @Roles('ADMIN')
  async get(@Param('id') id: string) {
    return this.usersService.findById(id);
  }

  @Patch(':id')
  @Roles('ADMIN')
  async patch(@Param('id') id: string, @Body() body: any) {
    return this.usersService.update(id, body);
  }
}
