import type { DatabaseConfig } from './database-config.interface';
import type { GrpcConfig } from './grpc-config.interface';

export interface AllConfigs {
	database: DatabaseConfig;
	grpc: GrpcConfig;
}
