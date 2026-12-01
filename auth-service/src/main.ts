import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import type { AllConfigs } from './config/interfaces';
import { configureGrpcServer } from './infrastructure';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	const config = app.get(ConfigService<AllConfigs, true>);

	configureGrpcServer(app, config);

	await app.startAllMicroservices();
	await app.listen(9101);
}

void bootstrap();
