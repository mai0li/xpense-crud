import {
  IsNotEmpty,
  MaxLength,
  IsDateString,
  Min,
  Validate,
} from 'class-validator';
import { IsFutureDate } from './is-future-date.validator';

export class CreateExpenseDto {
  @IsNotEmpty()
  @MaxLength(191)
  description: string;

  @IsDateString()
  @Validate(IsFutureDate)
  date: string;

  @Min(0)
  value: number;
}
