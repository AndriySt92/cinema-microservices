import { Module } from '@nestjs/common';

import { MessagingModule } from '@/infrastructure';
import { UsersClientGrpc } from '@/infrastructure/grpc/clients';
import { UserRepository } from '@/shared/repositories';

import { OtpModule } from '../otp';
import { TokenModule } from '../token';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
	imports: [OtpModule, TokenModule, MessagingModule],
	controllers: [AuthController],
	providers: [AuthService, UserRepository, UsersClientGrpc],
})
export class AuthModule {}
