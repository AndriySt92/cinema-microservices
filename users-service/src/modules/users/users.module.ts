import { GrpcClientsModule } from '@cinema-microservices-nest/common';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccountClientGrpc } from 'src/infrastructure';

import { UserEntity } from './entities/user.entity';
import { UsersController } from './users.controller';
import { UsersRepository } from './users.repository';
import { UsersService } from './users.service';

@Module({
	imports: [
		TypeOrmModule.forFeature([UserEntity]),
		GrpcClientsModule.register('ACCOUNT'),
	],
	controllers: [UsersController],
	providers: [UsersRepository, UsersService, AccountClientGrpc],
})
export class UsersModule {}
