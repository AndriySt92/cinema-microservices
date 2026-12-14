import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { AllConfigs } from './config';
import { configureGrpcServer } from './infrastructure';

async function bootstrap(): Promise<void> {
	const app = await NestFactory.create(AppModule);
	const config = app.get(ConfigService<AllConfigs, true>);

	configureGrpcServer(app, config);

	await app.init();
	await app.startAllMicroservices();
}

void bootstrap();
