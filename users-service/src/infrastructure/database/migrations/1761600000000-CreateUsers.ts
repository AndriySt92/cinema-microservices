import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUsers1761600000000 implements MigrationInterface {
	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`
			CREATE TABLE "users" (
				"id" character varying NOT NULL,
				"name" character varying,
				"avatar" character varying,
				CONSTRAINT "PK_users_id" PRIMARY KEY ("id")
			)
		`);
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query('DROP TABLE "users"');
	}
}
