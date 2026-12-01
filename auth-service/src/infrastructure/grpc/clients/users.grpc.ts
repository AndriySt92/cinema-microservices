import {
	GRPC_CLIENT_TOKENS,
	GRPC_SERVICE_NAMES,
	GrpcClientBase,
} from '@cinema-microservices-nest/common';
import type {
	CreateUserRequest,
	CreateUserResponse,
	UsersServiceClient,
} from '@cinema-microservices-nest/contracts/gen/users';
import { Inject, Injectable } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Injectable()
export class UsersClientGrpc extends GrpcClientBase<UsersServiceClient> {
	public constructor(@Inject(GRPC_CLIENT_TOKENS.USERS) client: ClientGrpc) {
		super(client, GRPC_SERVICE_NAMES.USERS);
	}

	public create(request: CreateUserRequest): Observable<CreateUserResponse> {
		return this.service.createUser(request);
	}
}
