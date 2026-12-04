import { JwtAuthService } from '@cinema-microservices-nest/jwt-auth';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import type { AllConfigs } from '@/config/interfaces';

@Injectable()
export class TokenService {
	private readonly accessTokenTtl: number;
	private readonly refreshTokenTtl: number;

	public constructor(
		private readonly configService: ConfigService<AllConfigs>,
		private readonly jwtAuthService: JwtAuthService,
	) {
		this.accessTokenTtl = this.configService.get('jwt.accessTtl', {
			infer: true,
		}) as number;

		this.refreshTokenTtl = this.configService.get('jwt.refreshTtl', {
			infer: true,
		}) as number;
	}

	public generate(userId: string) {
		const accessToken = this.jwtAuthService.generate(
			userId,
			this.accessTokenTtl,
		);

		const refreshToken = this.jwtAuthService.generate(
			userId,
			this.refreshTokenTtl,
		);

		return { accessToken, refreshToken };
	}

	public verify(token: string) {
		return this.jwtAuthService.verify(token);
	}
}
