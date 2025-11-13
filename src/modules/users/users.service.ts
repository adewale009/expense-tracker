import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private usersRepo: Repository<User>) {}

  async findByEmail(email: string) {
    return this.usersRepo.findOne({ where: { email } });
  }

  async findById(id: string) {
    return this.usersRepo.findOne({ where: { id } });
  }

  async create(payload: Partial<User>) {
    const user = this.usersRepo.create(payload);
    return this.usersRepo.save(user);
  }

  async list(page = 1, limit = 20) {
    const [items, total] = await this.usersRepo.findAndCount({ skip: (page - 1) * limit, take: limit });
    return { items, total, page, limit };
  }

  async update(id: string, patch: Partial<User>) {
    await this.usersRepo.update(id, patch);
    return this.findById(id);
  }
}
