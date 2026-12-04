import { GrpcClientsModule } from '@cinema-microservices-nest/common';
import { Module } from '@nestjs/common';

import {
	DatabaseModule,
	JwtAuthModule,
	LoggerModule,
	MessagingModule,
	RedisModule,
} from '@/infrastructure';

import { ConfigModule } from './config';
import { AccountModule, AuthModule, OtpModule, TokenModule } from './modules';

@Module({
	imports: [
		ConfigModule,
		JwtAuthModule,
		LoggerModule,
		DatabaseModule,
		GrpcClientsModule.register('USERS'),
		RedisModule,
		AuthModule,
		OtpModule,
		TokenModule,
		AccountModule,
		MessagingModule,
	],
})
export class AppModule {}
