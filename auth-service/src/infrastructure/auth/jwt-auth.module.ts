import { JwtAuthModule as JwtModule } from '@cinema-microservices-nest/jwt-auth';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { AllConfigs } from '@/config/interfaces';

@Module({
	imports: [
		JwtModule.registerAsync({
			inject: [ConfigService],
			useFactory: (configService: ConfigService<AllConfigs, true>) => ({
				secretKey: configService.get('jwt.secretKey', {
					infer: true,
				}),
			}),
		}),
	],
	exports: [JwtModule],
})
export class JwtAuthModule {}
