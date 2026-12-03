import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { LoggerModule as PinoLoggerModule } from 'nestjs-pino';

@Module({
	imports: [
		PinoLoggerModule.forRootAsync({
			inject: [ConfigService],
			useFactory: (configService: ConfigService) => ({
				pinoHttp: {
					level: configService.getOrThrow('LOG_LEVEL'),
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
		}),
	],
	exports: [PinoLoggerModule],
})
export class LoggerModule {}
