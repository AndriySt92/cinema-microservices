import { Global, Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';

import { databaseEnv, grpcEnv, jwtEnv, redisEnv, rmqEnv } from './env';

@Global()
@Module({
	imports: [
		NestConfigModule.forRoot({
			isGlobal: true,
			load: [databaseEnv, grpcEnv, redisEnv, jwtEnv, rmqEnv],
			envFilePath: [
				`.env.${process.env.NODE_ENV}.local`,
				`.env.${process.env.NODE_ENV}`,
				'.env',
			],
		}),
	],
	exports: [NestConfigModule],
})
export class ConfigModule {}
