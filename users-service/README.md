# Users service

NestJS gRPC microservice implementing `users.v1.UsersService` from the contracts package.

## Run locally

1. Copy `.env.example` to `.env` and set the PostgreSQL credentials.
2. Start PostgreSQL. The example uses the repository's host port `5433`.
3. From this directory, run `npm install`, then `npm run start:dev`.

The service listens on `GRPC_HOST:GRPC_PORT` (default `0.0.0.0:50053`). Set
`USERS_GRPC_URL=localhost:50053` in the API Gateway environment when running
both services on the host. Inside a container network, use the service DNS name
and port, for example `users-service:50053`.

TypeORM migrations run at startup. Schema synchronization is disabled. The
profile table stores `id`, `name`, and `avatar`; phone and email belong to the
auth/account domain and are not duplicated here.

## RPC mapping

| Contract RPC | Behavior |
| --- | --- |
| `GetMe` | Reads a profile by ID and returns `NOT_FOUND` when missing. |
| `CreateUser` | Creates a blank profile and returns `ALREADY_EXISTS` on duplicate ID. |
| `UpdateUser` | Updates supplied name/avatar fields and returns `NOT_FOUND` when missing. |
