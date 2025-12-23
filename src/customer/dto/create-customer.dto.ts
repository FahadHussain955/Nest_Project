import { Optional } from '@nestjs/common';
import { MaxLength, IsNotEmpty } from 'class-validator';

export class CreateCustomerDto {
  @IsNotEmpty()
  @MaxLength(225)
  readonly name: string;

  @IsNotEmpty()
  @MaxLength(15)
  readonly phone: string;

  @Optional()
  @MaxLength(225)
  readonly email: string;
}
