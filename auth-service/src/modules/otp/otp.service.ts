import { RpcStatus } from '@cinema-microservices-nest/common';
import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { PinoLogger } from 'nestjs-pino';
import { createHash } from 'node:crypto';
import { generateCode } from 'patcode';

import { RedisService } from '@/infrastructure';

@Injectable()
export class OtpService {
	public constructor(
		private readonly logger: PinoLogger,
		private readonly redisService: RedisService,
	) {
		this.logger.setContext(OtpService.name);
	}

	public async send(identifier: string, type: 'phone' | 'email') {
		const { code, hash } = this.generateCode();
		const key = `otp:${type}:${identifier}`;

		this.logger.debug({ type }, 'Generating OTP');

		try {
			await this.redisService.setWithTTL(key, hash, 300);
			console.log('code', code, 'hash', hash);
			this.logger.info({ type, ttl: 300 }, 'OTP stored successfully');
		} catch (err: unknown) {
			this.logger.error({ err, type }, 'Failed to store OTP in Redis');

			throw err;
		}

		return { code, hash };
	}

	public async verify(
		identifier: string,
		code: string,
		type: 'phone' | 'email',
	) {
		const key = `otp:${type}:${identifier}`;

		this.logger.debug({ type }, 'OTP verification started');

		const storedHash = await this.redisService.get(key);

		if (!storedHash) {
			this.logger.warn(
				{ type },
				'OTP verification failed: code missing or expired',
			);

			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				details: 'Invalid or expired code',
			});
		}

		const incomingHash = createHash('sha256').update(code).digest('hex');

		if (storedHash !== incomingHash) {
			this.logger.warn({ type }, 'OTP verification failed: invalid code');

			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				details: 'Invalid or expired code',
			});
		}

		await this.redisService.del(key);

		this.logger.info({ type }, 'OTP verified and removed successfully');
	}

	private generateCode() {
		const code = generateCode();
		const hash = createHash('sha256').update(code).digest('hex');

		this.logger.debug('OTP generated successfully');

		return { code, hash };
	}
}
