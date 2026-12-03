import { Module } from '@nestjs/common';

import {
	DatabaseModule,
	JwtAuthModule,
	LoggerModule,
	RedisModule,
} from '@/infrastructure';

import { ConfigModule } from './config';
import { AuthModule, OtpModule } from './modules';

@Module({
	imports: [
		ConfigModule,
		JwtAuthModule,
		LoggerModule,
		DatabaseModule,
		RedisModule,
		AuthModule,
		OtpModule,
	],
})
export class AppModule {}
