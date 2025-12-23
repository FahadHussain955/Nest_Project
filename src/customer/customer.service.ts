import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './customer.entity';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { parsePhoneNumber } from 'libphonenumber-js';

@Injectable()
export class CustomerService {
  constructor(
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  async createCustomer(customerData: CreateCustomerDto): Promise<Customer> {
    if (customerData.name.length < 3) {
      throw new BadRequestException(
        'The name should contain a minimum of 3 characters',
      );
    }

    if (customerData.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(customerData.email)) {
        throw new BadRequestException('Invalid email address.');
      }
    }
    const phoneNumber = parsePhoneNumber(customerData.phone);
    if (!phoneNumber || !phoneNumber.isValid()) {
      throw new BadRequestException('Invalid phone number.');
    }

    const existingPhoneNumber = await this.customerRepository.findOne({
      where: { phone: customerData.phone },
    });
    if (existingPhoneNumber) {
      throw new BadRequestException('Phone number already exists.');
    }
    const customer = new Customer();
    customer.name = customerData.name;
    customer.phone = customerData.phone;
    customer.email = customerData.email;
    customer.IsDeleted = false;
    customer.CreatedBy = 0;
    customer.DeletedBy = 0;
    customer.UpdatedBy = 0;
    try {
      return this.customerRepository.save(customer);
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  async getAllCustomer(): Promise<Customer[]> {
    return this.customerRepository.find();
  }

  async findOneCustomer(id: number): Promise<Customer> {
    return await this.customerRepository.findOne({ where: { id } });
  }

  async updateCustomer(id: number, dto: CreateCustomerDto) {
    const todo = await this.customerRepository.findOne({ where: { id } });
    if (!todo) {
      throw new BadRequestException(
        'The Customer for this Id could not be found.',
      );
    }
    if (dto.phone !== todo.phone) {
      const customerWithSamephonenumber = await this.customerRepository.findOne(
        {
          where: { phone: dto.phone },
        },
      );
      if (customerWithSamephonenumber) {
        throw new BadRequestException(
          'A customer with this phone number already exists.',
        );
      }
    }
    todo.UpdatedAt = new Date();
    todo.UpdatedBy = todo.id;
    const temp = Object.assign(todo, dto);
    return await this.customerRepository.save(temp);
  }

  async deleteCustomer(id: number) {
    const todo = await this.customerRepository.findOne({ where: { id } });
    if (!todo) {
      throw new BadRequestException(
        'The Customer for this Id could not be found.',
      );
    }
    todo.DeletedAt = new Date();
    todo.DeletedBy = todo.id;
    todo.IsDeleted = true;
    return await this.customerRepository.save(todo);
  }
}
