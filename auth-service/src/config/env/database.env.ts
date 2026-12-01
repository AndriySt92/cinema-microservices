import { registerAs } from '@nestjs/config';

import { validateEnv } from '@/shared/utils';

import type { DatabaseConfig } from '../interfaces';
import { DatabaseValidator } from '../validators';

export const databaseEnv = registerAs<DatabaseConfig>('database', () => {
	const env = validateEnv(process.env, DatabaseValidator);
	return {
		user: env.DATABASE_USER,
		password: env.DATABASE_PASSWORD,
		host: env.DATABASE_HOST,
		port: env.DATABASE_PORT,
		name: env.DATABASE_NAME,
	};
});
