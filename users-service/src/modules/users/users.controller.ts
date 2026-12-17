import type {
	CreateUserRequest,
	CreateUserResponse,
	GetMeRequest,
	GetMeResponse,
	UpdateUserRequest,
	UpdateUserResponse,
} from '@cinema-microservices-nest/contracts/gen/users';
import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';

import { UsersService } from './users.service';

@Controller()
export class UsersController {
	public constructor(private readonly usersService: UsersService) {}

	@GrpcMethod('UsersService', 'GetMe')
	public async getMe(data: GetMeRequest): Promise<GetMeResponse> {
		return await this.usersService.getMe(data);
	}

	@GrpcMethod('UsersService', 'CreateUser')
	public async create(data: CreateUserRequest): Promise<CreateUserResponse> {
		return await this.usersService.createUser(data);
	}
	@GrpcMethod('UsersService', 'UpdateUser')
	public updateUser(request: UpdateUserRequest): Promise<UpdateUserResponse> {
		return this.usersService.updateUser(request);
	}
}
