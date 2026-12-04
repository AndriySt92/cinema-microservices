import {
	JwtAuthModule,
	JwtAuthOptions,
} from '@cinema-microservices-nest/jwt-auth';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { AllConfigs } from '@/config/interfaces';

import { TokenService } from './token.service';

@Module({
	imports: [
		JwtAuthModule.registerAsync({
			useFactory: (
				configService: ConfigService<AllConfigs, true>,
			): JwtAuthOptions => {
				return {
					secretKey: configService.get<string>('jwt.secretKey', {
						infer: true,
					}),
				};
			},
			inject: [ConfigService],
		}),
	],
	providers: [TokenService],
	exports: [TokenService],
})
export class TokenModule {}
