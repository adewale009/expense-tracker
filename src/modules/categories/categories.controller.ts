import { Controller, Post, UseGuards, Request, Body, Get } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CreateCategoryDto } from './dtos/create-category.dto';

@Controller('categories')
export class CategoriesController {
  constructor(private service: CategoriesService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async list(@Request() req: any) {
    return this.service.listForUser(req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Request() req: any, @Body() dto: CreateCategoryDto) {
    return this.service.create(req.user.userId, dto);
  }
}
