import { RpcStatus } from '@cinema-microservices-nest/common';
import type {
	CreateUserRequest,
	CreateUserResponse,
	GetMeRequest,
	UpdateUserRequest,
	UpdateUserResponse,
} from '@cinema-microservices-nest/contracts/gen/users';
import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { AccountClientGrpc } from 'src/infrastructure';

import { UsersRepository } from './users.repository';

@Injectable()
export class UsersService {
	public constructor(
		private readonly usersRepository: UsersRepository,
		private readonly accountClient: AccountClientGrpc,
	) {}

	public async getMe(data: GetMeRequest) {
		const { id } = data;

		const profile = await this.usersRepository.findById(id);

		if (!profile)
			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				details: 'User not found',
			});

		const account = await this.accountClient.getAccount({ id });

		return {
			user: {
				id: profile.id,
				name: profile.name ?? undefined,
				avatar: profile.avatar ?? undefined,
				phone: account.phone,
				email: account.email,
			},
		};
	}

	public async createUser(
		data: CreateUserRequest,
	): Promise<CreateUserResponse> {
		try {
			await this.usersRepository.create({ id: data.id });
		} catch (error: unknown) {
			if (this.isUniqueViolation(error)) {
				throw new RpcException({
					code: RpcStatus.ALREADY_EXISTS,
					details: 'User profile already exists',
				});
			}
			throw error;
		}

		return { ok: true };
	}

	public async updateUser(
		data: UpdateUserRequest,
	): Promise<UpdateUserResponse> {
		const { userId, name, avatar } = data;

		const user = await this.usersRepository.findById(userId);

		if (!user)
			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				details: 'User not found',
			});

		await this.usersRepository.update(user.id, {
			...(name !== undefined && { name }),
			...(avatar !== undefined && { avatar }),
		});

		return { ok: true };
	}

	private isUniqueViolation(error: unknown): boolean {
		if (typeof error !== 'object' || error === null) return false;

		if ('code' in error && error.code === '23505') return true;

		if (!('driverError' in error)) return false;
		const driverError = error.driverError;
		return (
			typeof driverError === 'object' &&
			driverError !== null &&
			'code' in driverError &&
			driverError.code === '23505'
		);
	}
}
