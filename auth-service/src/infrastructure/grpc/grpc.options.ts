import { GRPC_PACKAGE_NAMES } from '@cinema-microservices-nest/common';
import { PROTO_PATHS } from '@cinema-microservices-nest/contracts';

export const GRPC_SERVER_OPTIONS = {
	package: [GRPC_PACKAGE_NAMES.AUTH, GRPC_PACKAGE_NAMES.ACCOUNT],
	protoPath: [PROTO_PATHS.AUTH, PROTO_PATHS.ACCOUNT],
};
