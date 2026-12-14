import { Module } from '@nestjs/common';

import { ConfigModule } from './config';
import { DatabaseModule } from './infrastructure';
import { UsersModule } from './modules';

@Module({
	imports: [ConfigModule, DatabaseModule, UsersModule],
})
export class AppModule {}
