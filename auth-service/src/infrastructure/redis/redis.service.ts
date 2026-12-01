import {
	Injectable,
	Logger,
	OnModuleDestroy,
	OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, RedisClientType, SetOptions } from 'redis';

import { AllConfigs } from '@/config/interfaces';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
	private readonly logger = new Logger(RedisService.name);

	public readonly client: RedisClientType;

	public constructor(config: ConfigService<AllConfigs, true>) {
		const username = config.get('redis.user', { infer: true });
		const password = config.get('redis.password', {
			infer: true,
		});
		const host = config.get('redis.host', { infer: true });
		const port = config.get('redis.port', { infer: true });
		const database = config.get('redis.db', { infer: true });

		this.client = createClient({
			...(username ? { username } : {}),
			password,
			database,
			socket: {
				host,
				port,
				reconnectStrategy: retries => {
					if (retries > 10) {
						return new Error('Redis reconnect limit exceeded');
					}

					return Math.min(retries * 500, 5000);
				},
			},
		});

		this.client.on('error', error => {
			this.logger.error('Redis client error', error);
		});
	}

	async onModuleInit() {
		const start = Date.now();

		this.logger.log('Connecting to Redis...');

		await this.client.connect();

		this.logger.log(
			`Redis connected successfully (time=${Date.now() - start}ms)`,
		);
	}

	public async onModuleDestroy(): Promise<void> {
		if (this.client.isOpen) {
			await this.client.quit();

			this.logger.log('Redis connection closed');
		}
	}

	public async get(key: string) {
		return this.client.get(key);
	}

	public async set(key: string, value: string, options?: SetOptions) {
		return this.client.set(key, value, options);
	}

	public async incr(key: string) {
		return this.client.incr(key);
	}

	public async expire(key: string, seconds: number) {
		return this.client.expire(key, seconds);
	}

	public async exists(key: string) {
		return this.client.exists(key);
	}

	public async del(key: string) {
		return this.client.del(key);
	}

	public async setWithTTL(
		key: string,
		value: string,
		ttlSeconds: number,
	): Promise<void> {
		await this.client.set(key, value, {
			EX: ttlSeconds,
		});
	}
}
