import { Module } from '@nestjs/common';

import { JwtAuthModule, LoggerModule } from '@/infrastructure';

import { ConfigModule } from './config';

@Module({
	imports: [ConfigModule, JwtAuthModule, LoggerModule],
})
export class AppModule {}
