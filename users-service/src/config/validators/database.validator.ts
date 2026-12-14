import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator';

export class DatabaseValidator {
	@IsString()
	@IsNotEmpty()
	public DATABASE_USERNAME!: string;

	@IsString()
	@IsNotEmpty()
	public DATABASE_PASSWORD!: string;

	@IsString()
	@IsNotEmpty()
	public DATABASE_HOST!: string;

	@Type(() => Number)
	@IsInt()
	@Min(1)
	@Max(65535)
	@IsNotEmpty()
	public DATABASE_PORT!: number;

	@IsString()
	@IsNotEmpty()
	public DATABASE_NAME!: string;

	@IsString()
	@IsNotEmpty()
	public DATABASE_LOGGING!: string;

	@IsString()
	@IsNotEmpty()
	public DATABASE_SYNC!: string;
}
