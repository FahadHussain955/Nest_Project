import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { CommonColumns } from 'src/common_column/common_column.entity';
import { Optional } from '@nestjs/common';
import { IsPhoneNumber } from 'class-validator';

@Entity('Customer')
export class Customer extends CommonColumns {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 225, nullable: false })
  name: string;

  @IsPhoneNumber()
  @Column({ length: 20, nullable: false })
  phone: string;

  @Optional()
  @Column({ length: 225, nullable: true })
  email: string;

}
