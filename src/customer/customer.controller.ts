import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Logger,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { Customer } from './customer.entity';

@Controller('customer')
export class CustomerController {
  constructor(
    private readonly service: CustomerService,
    private readonly logger: Logger,
  ) {}

  @Post()
  async createCustomer(
    @Body() dto: CreateCustomerDto,
  ): Promise<CreateCustomerDto> {
    try {
      return await this.service.createCustomer(dto);
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  @Get()
  async getAllCustomer(): Promise<Customer[]> {
    try {
      return await this.service.getAllCustomer();
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  @Get(':id')
  async getCustomerById(@Param('id') id: number): Promise<Customer> {
    try {
      return await this.service.findOneCustomer(id);
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  @Put(':id')
  async Update(@Param('id') id: number, @Body() dto: CreateCustomerDto) {
    try {
      return await this.service.updateCustomer(id, dto);
    } catch (error) {
      this.logger.warn('update attempt failed', CreateCustomerDto);
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  @Delete(':id')
  async delete(@Param('id') id: number) {
    try {
      return await this.service.deleteCustomer(id);
    } catch (error) {
      this.logger.warn('delete attempt failed', CreateCustomerDto);
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }
}
