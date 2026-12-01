import type { DatabaseConfig } from './database-config.interface';
import type { GrpcConfig } from './grpc-config.interface';
import type { JwtConfig } from './jwt-config.interface';
import type { RedisConfig } from './redis-config.interface';
import { RmqConfig } from './rmq.interface';

export interface AllConfigs {
	database: DatabaseConfig;
	grpc: GrpcConfig;
	jwt: JwtConfig;
	redis: RedisConfig;
	rmq: RmqConfig;
}
