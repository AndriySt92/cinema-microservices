import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class JwtValidator {
	@IsString()
	@IsNotEmpty()
	public JWT_SECRET_KEY!: string;

	@IsNumber()
	@IsNotEmpty()
	public JWT_ACCESS_TTL!: number;

	@IsNumber()
	@IsNotEmpty()
	public JWT_REFRESH_TTL!: number;
}
