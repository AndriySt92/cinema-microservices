import { JwtAuthModule } from '@cinema-microservices-nest/jwt-auth';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';

import { databaseEnv, grpcEnv, jwtEnv, redisEnv, rmqEnv } from './config/env';
import { AllConfigs } from './config/interfaces';

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			load: [databaseEnv, grpcEnv, redisEnv, jwtEnv, rmqEnv],
			envFilePath: [
				`.env.${process.env.NODE_ENV}.local`,
				`.env.${process.env.NODE_ENV}`,
				'.env',
			],
		}),
		JwtAuthModule.registerAsync({
			imports: [ConfigModule],
			inject: [ConfigService],
			useFactory: (configService: ConfigService<AllConfigs>) => ({
				secretKey: configService.get('jwt.secretKey', {
					infer: true,
				}) as string,
			}),
		}),
		LoggerModule.forRoot({
			pinoHttp: {
				level: process.env.LOG_LEVEL,
				transport: {
					target: 'pino/file',
					options: {
						destination: '/var/log/services/auth/auth.log',
						mkdir: true,
					},
				},
				messageKey: 'msg',
				customProps: () => ({
					service: 'auth-service',
				}),
			},
		}),
	],
})
export class AppModule {}
