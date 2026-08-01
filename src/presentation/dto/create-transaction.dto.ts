import { IsString, IsNotEmpty, IsNumber, IsEmail } from 'class-validator';

export class CreateTransactionDto {
  @IsString()
  @IsNotEmpty()
  productId!: string;

  @IsNumber()
  quantity!: number;

  @IsEmail()
  email!: string;

  @IsString()
  @IsNotEmpty()
  fullName!: string;

  @IsNumber()
  phone!: number;

  @IsString()
  @IsNotEmpty()
  cardToken!: string;

  @IsString()
  @IsNotEmpty()
  acceptanceToken!: string;

  @IsString()
  @IsNotEmpty()
  acceptanceAuthToken!: string;

  @IsString()
  @IsNotEmpty()
  idempotencyKey!: string;
}
