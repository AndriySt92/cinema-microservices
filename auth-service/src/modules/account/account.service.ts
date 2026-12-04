import { RpcStatus } from '@cinema-microservices-nest/common';
import { convertEnum } from '@cinema-microservices-nest/common';
import type {
	ConfirmEmailChangeRequest,
	ConfirmPhoneChangeRequest,
	GetAccountRequest,
	InitEmailChangeRequest,
	InitPhoneChangeRequest,
} from '@cinema-microservices-nest/contracts/gen/account';
import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { PinoLogger } from 'nestjs-pino';

import { MessagingService } from '@/infrastructure';
import { UserRepository } from '@/shared/repositories';

import { OtpService } from '../otp';

import { AccountRepository } from './account.repository';

enum Role {
	USER = 0,
	ADMIN = 1,
	UNRECOGNIZED = -1,
}

@Injectable()
export class AccountService {
	public constructor(
		private readonly logger: PinoLogger,
		private readonly accountRepository: AccountRepository,
		private readonly userRepository: UserRepository,
		private readonly otpService: OtpService,
		private readonly messagingService: MessagingService,
	) {
		this.logger.setContext(AccountService.name);
	}

	public async getAccount(data: GetAccountRequest) {
		const { id } = data;

		const account = await this.accountRepository.findById(id);

		if (!account) {
			this.logger.warn({ accountId: id }, 'Account not found');

			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				details: 'Account not found',
			});
		}

		this.logger.debug({ accountId: id }, 'Account retrieved successfully');

		return {
			id: account.id,
			phone: account.phone,
			email: account.email,
			isPhoneVerified: account.isPhoneVerified,
			isEmailVerified: account.isEmailVerified,
			role: convertEnum(Role, account.role),
		};
	}

	public async initEmailChange(data: InitEmailChangeRequest) {
		const { email, userId } = data;

		this.logger.info({ userId }, 'Email change initiated');

		const existing = await this.userRepository.findByEmail(email);

		if (existing) {
			this.logger.warn(
				{ userId },
				'Email change rejected: email already in use',
			);

			throw new RpcException({
				code: RpcStatus.ALREADY_EXISTS,
				details: 'Email already in use',
			});
		}

		const { code, hash } = await this.otpService.send(email, 'email');
		console.log('code', code, 'hash', hash);

		await this.accountRepository.upsertPendingChange({
			accountId: userId,
			type: 'email',
			value: email,
			codeHash: hash,
			expiresAt: new Date(Date.now() + 5 * 60 * 1000),
		});

		this.messagingService.emailChanged({
			email,
			code,
		});

		this.logger.info(
			{ userId },
			'Email change request created successfully',
		);

		return { ok: true };
	}

	public async confirmEmailChange(data: ConfirmEmailChangeRequest) {
		const { email, code, userId } = data;

		this.logger.info({ userId }, 'Email change confirmation initiated');

		const pending = await this.accountRepository.findPendingChange(
			userId,
			'email',
		);

		if (!pending) {
			this.logger.warn(
				{ userId },
				'Email change confirmation rejected: no pending request',
			);

			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				details: 'No pending request',
			});
		}

		if (pending.value !== email) {
			this.logger.warn(
				{ userId },
				'Email change confirmation rejected: email mismatch',
			);

			throw new RpcException({
				code: RpcStatus.INVALID_ARGUMENT,
				details: 'Email mismatch',
			});
		}

		if (pending.expiresAt < new Date()) {
			this.logger.warn(
				{ userId },
				'Email change confirmation rejected: code expired',
			);

			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				details: 'Code expired',
			});
		}

		await this.otpService.verify(pending.value, code, 'email');

		await this.userRepository.update(userId, {
			email,
			isEmailVerified: true,
		});

		await this.accountRepository.deletePendingChange(userId, 'email');

		this.logger.info({ userId }, 'Email changed successfully');

		return { ok: true };
	}

	public async initPhoneChange(data: InitPhoneChangeRequest) {
		const { phone, userId } = data;

		this.logger.info({ userId }, 'Phone change initiated');

		const existing = await this.userRepository.findByPhone(phone);

		if (existing) {
			this.logger.warn(
				{ userId },
				'Phone change rejected: phone already in use',
			);

			throw new RpcException({
				code: RpcStatus.ALREADY_EXISTS,
				details: 'Phone already in use',
			});
		}

		const { code, hash } = await this.otpService.send(phone, 'phone');
		console.log('code', code, 'hash', hash);

		await this.accountRepository.upsertPendingChange({
			accountId: userId,
			type: 'phone',
			value: phone,
			codeHash: hash,
			expiresAt: new Date(Date.now() + 5 * 60 * 1000),
		});

		this.messagingService.phoneChanged({
			phone,
			code,
		});

		this.logger.info(
			{ userId },
			'Phone change request created successfully',
		);

		return { ok: true };
	}

	public async confirmPhoneChange(data: ConfirmPhoneChangeRequest) {
		const { phone, code, userId } = data;

		this.logger.info({ userId }, 'Phone change confirmation initiated');

		const pending = await this.accountRepository.findPendingChange(
			userId,
			'phone',
		);

		if (!pending) {
			this.logger.warn(
				{ userId },
				'Phone change confirmation rejected: no pending request',
			);

			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				details: 'No pending request',
			});
		}

		if (pending.value !== phone) {
			this.logger.warn(
				{ userId },
				'Phone change confirmation rejected: phone mismatch',
			);

			throw new RpcException({
				code: RpcStatus.INVALID_ARGUMENT,
				details: 'Phone mismatch',
			});
		}

		if (pending.expiresAt < new Date()) {
			this.logger.warn(
				{ userId },
				'Phone change confirmation rejected: code expired',
			);

			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				details: 'Code expired',
			});
		}

		await this.otpService.verify(pending.value, code, 'phone');

		await this.userRepository.update(userId, {
			phone,
			isPhoneVerified: true,
		});

		await this.accountRepository.deletePendingChange(userId, 'phone');

		this.logger.info({ userId }, 'Phone changed successfully');

		return { ok: true };
	}
}
