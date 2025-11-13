import { IsNumber, IsString, IsOptional, IsDateString, Min, IsUUID } from 'class-validator';

export class CreateExpenseDto {
  @IsUUID() userId?: string; // optional if user from token
  @IsNumber() @Min(0) amount: number;
  @IsOptional() @IsString() currency?: string;
  @IsOptional() @IsString() categoryId?: string;
  @IsOptional() @IsString() paymentMethodId?: string;
  @IsDateString() date: string; // ISO date
  @IsOptional() @IsString() description?: string;
}
