import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoriesService {
  constructor(@InjectRepository(Category) private repo: Repository<Category>) {}

  async listForUser(userId?: string) {
    return this.repo.find({ where: userId ? { userId } : {} });
  }

  async create(userId: string | undefined, dto: any) {
    const cat = this.repo.create({ ...dto, userId });
    return this.repo.save(cat);
  }
}
