import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Expense } from './entities/expense.entity';
import { CreateExpenseDto } from './dtos/create-expense.dto';
import { UsersService } from '../users/users.service';
import { BudgetsService } from '../budgets/budgets.service';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(Expense) private repo: Repository<Expense>,
    private usersService: UsersService,
    private budgetsService: BudgetsService,
    private dataSource: DataSource,
  ) {}

  async create(userId: string, dto: CreateExpenseDto) {
    // transaction: create expense and update monthly summary / check budget
    return await this.dataSource.transaction(async manager => {
      const user = await this.usersService.findById(userId);
      if (!user) throw new NotFoundException('User not found');

      const expense = manager.create(Expense, {
        user,
        amount: dto.amount.toFixed(2),
        currency: dto.currency || 'NGN',
        categoryId: dto.categoryId,
        paymentMethodId: dto.paymentMethodId,
        date: dto.date,
        description: dto.description,
      });

      const saved = await manager.save(expense);

      // budget check
      await this.budgetsService.trackExpenseForMonth(userId, dto.date, dto.amount, manager);

      return saved;
    });
  }

  async findOne(id: string) {
    return this.repo.findOne({ where: { id } });
  }

  async listForUser(userId: string, options: { start?: string; end?: string; categoryId?: string; page?: number; limit?: number } = {}) {
    const qb = this.repo.createQueryBuilder('e').where('e.userId = :userId', { userId });

    if (options.start && options.end) {
      qb.andWhere('e.date BETWEEN :start AND :end', { start: options.start, end: options.end });
    }
    if (options.categoryId) {
      qb.andWhere('e.categoryId = :cat', { cat: options.categoryId });
    }

    const page = options.page || 1;
    const limit = options.limit || 25;
    qb.orderBy('e.date', 'DESC').skip((page - 1) * limit).take(limit);

    const [items, total] = await qb.getManyAndCount();
    return { items, total, page, limit };
  }

  async remove(id: string) {
    const e = await this.findOne(id);
    if (!e) throw new NotFoundException('Expense not found');
    await this.repo.delete(id);
    return { ok: true };
  }
}
