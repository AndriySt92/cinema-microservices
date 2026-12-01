import { registerAs } from '@nestjs/config';

import { validateEnv } from '@/shared/utils';

import type { JwtConfig } from '../interfaces';
import { JwtValidator } from '../validators';

export const jwtEnv = registerAs<JwtConfig>('jwt', () => {
	const env = validateEnv(process.env, JwtValidator);
	return {
		secretKey: env.JWT_SECRET_KEY,
		accessTtl: env.JWT_ACCESS_TTL,
		refreshTtl: env.JWT_REFRESH_TTL,
	};
});
