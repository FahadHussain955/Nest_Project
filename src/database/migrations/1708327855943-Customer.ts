import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class Customer1708327855943 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'Customer',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
            isNullable: false,
          },
          {
            name: 'name',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'phone',
            type: 'varchar',
            length: '20',
            isNullable: false,
          },
          {
            name: 'email',
            type: 'varchar',
            length: '225',
            isNullable: true,
          },
          {
            name: 'isDeleted',
            type: 'bit',
          },
          {
            name: 'DeletedAt',
            type: 'timestamp',
            default: 'null',
          },
          {
            name: 'UpdatedAt',
            type: 'timestamp',
            default: 'null',
          },
          {
            name: 'CreatedAt',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('Customer');
  }
}
