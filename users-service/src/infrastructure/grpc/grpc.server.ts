import { createGrpcServer } from '@cinema-microservices-nest/common';
import { type INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import type { AllConfigs } from '@/config/interfaces';

import { GRPC_SERVER_OPTIONS } from './grpc.options';

export function configureGrpcServer(
	app: INestApplication,
	config: ConfigService<AllConfigs, true>,
): void {
	createGrpcServer(
		app,
		config.get('grpc.host', { infer: true }),
		config.get('grpc.port', { infer: true }),
		GRPC_SERVER_OPTIONS,
	);
}
