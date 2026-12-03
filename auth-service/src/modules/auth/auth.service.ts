import { RpcStatus } from '@cinema-microservices-nest/common';
import {
	RefreshRequest,
	SendOtpRequest,
	VerifyOtpRequest,
} from '@cinema-microservices-nest/contracts/gen/auth';
import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { Account } from '@prisma/generated/client';
import { PinoLogger } from 'nestjs-pino';
import { lastValueFrom } from 'rxjs';

import { MessagingService, UsersClientGrpc } from '@/infrastructure';
import { UserRepository } from '@/shared/repositories/user.repository';

import { OtpService } from '../otp';
import { TokenService } from '../token';

@Injectable()
export class AuthService {
	public constructor(
		private readonly logger: PinoLogger,
		private readonly userRepository: UserRepository,
		private readonly otpService: OtpService,
		private readonly tokenService: TokenService,
		private readonly messagingService: MessagingService,
		private readonly usersClient: UsersClientGrpc,
	) {
		this.logger.setContext(AuthService.name);
	}

	public async sendOtp(data: SendOtpRequest) {
		const { identifier, type } = data;

		this.logger.info({ type }, 'OTP request received');

		let account: Account | null;

		if (type === 'phone') {
			account = await this.userRepository.findByPhone(identifier);
		} else {
			account = await this.userRepository.findByEmail(identifier);
		}

		if (!account) {
			this.logger.info({ type }, 'Creating account for OTP verification');

			account = await this.userRepository.create({
				email: type === 'email' ? identifier : undefined,
				phone: type === 'phone' ? identifier : undefined,
			});
		}

		const { code } = await this.otpService.send(
			identifier,
			type as 'phone' | 'email',
		);

		this.logger.debug(
			{ type, accountId: account.id },
			'Publishing OTP notification event',
		);

		await lastValueFrom(
			this.messagingService.otpRequested({
				identifier,
				type: type as 'PHONE' | 'EMAIL',
				code,
			}),
		);

		this.logger.info(
			{ type, accountId: account.id },
			'OTP notification event published successfully',
		);

		return { ok: true };
	}

	public async verifyOtp(data: VerifyOtpRequest) {
		const { identifier, code, type } = data;

		this.logger.info({ type }, 'OTP verification initiated');

		await this.otpService.verify(
			identifier,
			code,
			type as 'phone' | 'email',
		);

		let account: Account | null;

		if (type === 'phone') {
			account = await this.userRepository.findByPhone(identifier);
		} else {
			account = await this.userRepository.findByEmail(identifier);
		}

		if (!account) {
			this.logger.warn(
				{ type },
				'OTP verified but account was not found',
			);

			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				details: 'Account not found',
			});
		}

		if (type === 'phone' && !account.isPhoneVerified) {
			await this.userRepository.update(account.id, {
				isPhoneVerified: true,
			});

			this.logger.info(
				{ accountId: account.id, type },
				'Phone verified successfully',
			);
		}

		if (type === 'email' && !account.isEmailVerified) {
			await this.userRepository.update(account.id, {
				isEmailVerified: true,
			});

			this.logger.info(
				{ accountId: account.id, type },
				'Email verified successfully',
			);
		}

		this.logger.info(
			{ accountId: account.id },
			'OTP verification completed successfully',
		);

		// Fire-and-forget: subscribing starts the gRPC Observable.
		// We don't wait for users-service to create the profile before returning tokens.
		// Any failure is logged asynchronously.
		this.usersClient.create({ id: account.id }).subscribe({
			error: (err: unknown) => {
				this.logger.error(
					{
						err,
						accountId: account.id,
					},
					'Failed to create user profile',
				);
			},
		});

		return this.tokenService.generate(account.id);
	}

	public refresh(data: RefreshRequest) {
		this.logger.debug('Refresh token requested');

		const result = this.tokenService.verify(data.refreshToken);

		if (!result.valid) {
			this.logger.warn(
				{ reason: result.reason },
				'Refresh token verification failed',
			);

			throw new RpcException({
				code: RpcStatus.UNAUTHENTICATED,
				details: result.reason,
			});
		}

		this.logger.info(
			{ userId: result.userId },
			'Refresh token verified successfully',
		);

		return this.tokenService.generate(result.userId);
	}
}
