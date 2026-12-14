import {
	GRPC_CLIENT_TOKENS,
	GRPC_SERVICE_NAMES,
	GrpcClientBase,
} from '@cinema-microservices-nest/common';
import type {
	AccountServiceClient,
	GetAccountRequest,
	GetAccountResponse,
} from '@cinema-microservices-nest/contracts/gen/account';
import { Inject, Injectable } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class AccountClientGrpc extends GrpcClientBase<AccountServiceClient> {
	public constructor(@Inject(GRPC_CLIENT_TOKENS.ACCOUNT) client: ClientGrpc) {
		super(client, GRPC_SERVICE_NAMES.ACCOUNT);
	}

	public getAccount(request: GetAccountRequest): Promise<GetAccountResponse> {
		return lastValueFrom(this.service.getAccount(request));
	}
}
