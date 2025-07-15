import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'isFutureDate', async: false })
export class IsFutureDate implements ValidatorConstraintInterface {
  validate(date: string) {
    return new Date(date) <= new Date();
  }
  defaultMessage() {
    return 'A data não pode ser no futuro';
  }
}
