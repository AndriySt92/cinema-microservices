import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';

import type { AllConfigs } from '@/config/interfaces';

import { MessagingService } from './messaging.service';

@Global()
@Module({
	imports: [
		ClientsModule.registerAsync([
			{
				name: 'NOTIFICATIONS_CLIENT',
				useFactory: (configService: ConfigService<AllConfigs>) => ({
					transport: Transport.RMQ,
					options: {
						urls: [
							configService.get('rmq.url', {
								infer: true,
							}),
						],
						queue: configService.get<string>(
							'rmq.notificationsQueue',
							{
								infer: true,
							},
						),
						queueOptions: {
							durable: true,
						},
					},
				}),
				inject: [ConfigService],
			},
		]),
	],
	providers: [MessagingService],
	exports: [MessagingService],
})
export class MessagingModule {}
