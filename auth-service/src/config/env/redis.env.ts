import { registerAs } from '@nestjs/config';

import { validateEnv } from '@/shared/utils';

import type { RedisConfig } from '../interfaces';
import { RedisValidator } from '../validators';

export const redisEnv = registerAs<RedisConfig>('redis', () => {
	const env = validateEnv(process.env, RedisValidator);
	return {
		user: env.REDIS_USER,
		password: env.REDIS_PASSWORD,
		host: env.REDIS_HOST,
		port: env.REDIS_PORT,
		db: env.REDIS_DB,
	};
});
