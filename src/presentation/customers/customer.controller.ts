import { Body, Controller, Post } from '@nestjs/common';
import { CreateCustomerDto } from '../dto/create-customer.dto';
import { CreateCustomerUseCase } from 'src/application/use-cases/customer/create-customer.use-case';

@Controller('customers')
export class CustomersController {
  constructor(private readonly createCustomerUseCase: CreateCustomerUseCase) {}

  @Post()
  async create(@Body() dto: CreateCustomerDto) {
    return this.createCustomerUseCase.execute(dto);
  }
}
