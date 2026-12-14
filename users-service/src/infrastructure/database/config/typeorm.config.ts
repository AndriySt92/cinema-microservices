import { ConfigService } from '@nestjs/config';
import type { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { UserEntity } from 'src/modules/users/entities/user.entity';

import { AllConfigs } from '@/config/interfaces';

export const getTypeOrmConfig = (
	configService: ConfigService<AllConfigs, true>,
): TypeOrmModuleOptions => {
	console.log(configService.get('database.password', { infer: true }));
	console.log(configService.get('database.host', { infer: true }));
	console.log(configService.get('database.port', { infer: true }));
	return {
		type: 'postgres',
		host: configService.get('database.host', { infer: true }),
		port: configService.get('database.port', { infer: true }),
		username: configService.get('database.username', { infer: true }),
		password: configService.get('database.password', { infer: true }),
		database: configService.get('database.name', { infer: true }),
		entities: [UserEntity],
		synchronize:
			configService.get('database.sync', { infer: true }) === 'true',
		logging:
			configService.get('database.logging', { infer: true }) === 'true',
	};
};
