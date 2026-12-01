import { JwtAuthOptions } from '@cinema-microservices-nest/jwt-auth';
import { ConfigService } from '@nestjs/config';

import type { AllConfigs } from '../interfaces';

export function getJwtConfig(
	configService: ConfigService<AllConfigs, true>,
): JwtAuthOptions {
	return {
		secretKey: configService.get<string>('jwt.secretKey', {
			infer: true,
		}),
	};
}
