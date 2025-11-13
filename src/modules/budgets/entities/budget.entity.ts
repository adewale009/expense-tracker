import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'budgets' })
export class Budget {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column({ type: 'date' })
  month: string; // store first day of month, e.g. 2025-11-01

  @Column('numeric', { precision: 14, scale: 2 })
  amount: string;

  @Column('numeric', { precision: 14, scale: 2, default: 0 })
  spent: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}