import { Controller, Post, UseGuards, Body, Request, Get, Query, Param, Delete } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CreateExpenseDto } from './dtos/create-expense.dto';

@Controller('expenses')
@UseGuards(JwtAuthGuard)
export class ExpensesController {
  constructor(private service: ExpensesService) {}

  @Post()
  async create(@Request() req: any, @Body() dto: CreateExpenseDto) {
    const userId = req.user.userId;
    return this.service.create(userId, dto);
  }

  @Get()
  async list(
    @Request() req: any,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('category') category?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '25',
  ) {
    return this.service.listForUser(req.user.userId, {
      start: startDate,
      end: endDate,
      categoryId: category,
      page: +page,
      limit: +limit,
    });
  }

  @Get(':id')
  async one(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
