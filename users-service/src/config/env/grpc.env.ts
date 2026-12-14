import { registerAs } from '@nestjs/config';

import { validateEnv } from '@/shared/utils';

import type { GrpcConfig } from '../interfaces';
import { GrpcValidator } from '../validators';

export const grpcEnv = registerAs<GrpcConfig>('grpc', () => {
	const env = validateEnv(process.env, GrpcValidator);
	return {
		host: env.GRPC_HOST,
		port: env.GRPC_PORT,
		clients: { account: env.ACCOUNT_GRPC_URL },
	};
});
